// Ejecutor local ligero para verificar la coleccion Postman (UNAM-Calidad-Minimarket)
// y medir latencias RNF01 (p50/p95 < 3000 ms) sobre minimarket_calidad_test sin instalar herramientas extra.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

process.env.DB_NAME = 'minimarket_calidad_test';

const backendDir = path.join(__dirname, '..', 'backend');
process.chdir(backendDir);

const app = require(path.join(backendDir, 'src', 'app'));
const pool = require(path.join(backendDir, 'src', 'config', 'database'));

function interpolate(str, vars) {
    return String(str).replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
}

function makeExpect(actual) {
    const chain = {
        to: {
            eql(expected) {
                if (actual !== expected) {
                    throw new Error(`Expected ${JSON.stringify(actual)} to equal ${JSON.stringify(expected)}`);
                }
            },
            include(sub) {
                if (Array.isArray(actual)) {
                    if (!actual.includes(sub)) throw new Error(`Expected array to include ${JSON.stringify(sub)}`);
                } else if (!String(actual).includes(String(sub))) {
                    throw new Error(`Expected "${actual}" to include "${sub}"`);
                }
            },
            be: {
                a(type) {
                    if (typeof actual !== type) throw new Error(`Expected typeof ${typeof actual} to be ${type}`);
                    return {
                        and: {
                            not: {
                                get empty() {
                                    if (!actual || actual.length === 0) throw new Error('Expected non-empty value');
                                    return true;
                                }
                            }
                        }
                    };
                },
                an(type) {
                    if (type === 'object' && (typeof actual !== 'object' || actual === null)) {
                        throw new Error(`Expected object, got ${typeof actual}`);
                    }
                    return true;
                }
            }
        }
    };
    return chain;
}

function percentile(sorted, p) {
    const idx = Math.ceil((p / 100) * sorted.length) - 1;
    return sorted[Math.max(0, Math.min(sorted.length - 1, idx))];
}

async function run() {
    const collection = JSON.parse(fs.readFileSync(path.join(__dirname, 'UNAM-Calidad-Minimarket.postman_collection.json'), 'utf8'));
    const envFile = JSON.parse(fs.readFileSync(path.join(__dirname, 'UNAM-Calidad-Minimarket.postman_environment.json'), 'utf8'));
    const vars = Object.fromEntries(envFile.values.map(v => [v.key, v.value]));

    const server = await new Promise(resolve => {
        const s = app.listen(0, '127.0.0.1', () => resolve(s));
    });
    vars.base_url = `http://127.0.0.1:${server.address().port}`;

    let totalAssertions = 0;
    let passedAssertions = 0;
    let failedAssertions = 0;
    const tStart = Date.now();

    try {
        console.log('=== Ejecucion de Coleccion Postman: ' + collection.info.name + ' ===');
        for (const item of collection.item) {
            const url = interpolate(item.request.url, vars);
            const headers = {};
            for (const h of item.request.header || []) {
                headers[h.key] = interpolate(h.value, vars);
            }
            const opts = { method: item.request.method, headers };
            if (item.request.body && item.request.body.raw) {
                opts.body = interpolate(item.request.body.raw, vars);
            }

            const resp = await fetch(url, opts);
            const text = await resp.text();
            let parsedJson = null;
            try { parsedJson = JSON.parse(text); } catch { /* non-json */ }

            const testEvent = (item.event || []).find(e => e.listen === 'test');
            if (testEvent && testEvent.script && testEvent.script.exec) {
                const pm = {
                    response: {
                        code: resp.status,
                        json: () => parsedJson,
                        to: {
                            have: {
                                status(expected) {
                                    if (resp.status !== expected) {
                                        throw new Error(`Expected status ${expected}, got ${resp.status}`);
                                    }
                                }
                            }
                        }
                    },
                    expect: makeExpect,
                    environment: {
                        set: (k, v) => { vars[k] = v; },
                        get: (k) => vars[k]
                    },
                    test(name, fn) {
                        totalAssertions++;
                        try {
                            fn();
                            passedAssertions++;
                            console.log(`  [PASS] ${item.name} -> ${name}`);
                        } catch (err) {
                            failedAssertions++;
                            console.error(`  [FAIL] ${item.name} -> ${name}: ${err.message}`);
                        }
                    }
                };
                vm.runInNewContext(testEvent.script.exec.join('\n'), { pm, Number, String, Array, JSON });
            }
        }

        const totalMs = Date.now() - tStart;
        console.log(`\nResumen Postman (Practica 4): Peticiones=${collection.item.length} | Aserciones=${totalAssertions} | Passed=${passedAssertions} | Failed=${failedAssertions} | Tiempo=${totalMs}ms`);

        // Medicion no funcional RNF01 (20 consecutivas + 5 concurrentes)
        const timings = [];
        let errCount = 0;
        for (let i = 0; i < 20; i++) {
            const s = performance.now();
            const r = await fetch(`${vars.base_url}/api/tiendas/1/productos`);
            timings.push(performance.now() - s);
            if (r.status >= 500) errCount++;
        }
        const concurrentRes = await Promise.all(
            Array.from({ length: 5 }, async () => {
                const s = performance.now();
                const r = await fetch(`${vars.base_url}/api/tiendas`);
                const dt = performance.now() - s;
                return { dt, status: r.status };
            })
        );
        for (const c of concurrentRes) {
            timings.push(c.dt);
            if (c.status >= 500) errCount++;
        }
        timings.sort((a, b) => a - b);
        const p50 = percentile(timings, 50).toFixed(2);
        const p95 = percentile(timings, 95).toFixed(2);
        const max = timings[timings.length - 1].toFixed(2);
        console.log(`Rendimiento RNF01 (25 req): p50=${p50}ms | p95=${p95}ms | max=${max}ms | errores_5xx=${errCount}`);

        if (failedAssertions > 0 || errCount > 0) {
            process.exitCode = 1;
        }
    } finally {
        await new Promise(r => server.close(r));
        await pool.end();
    }
}

run().catch(err => {
    console.error(err);
    process.exit(1);
});
