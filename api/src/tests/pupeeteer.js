// // Headers personalizados a usar en todas las requests
// const customHeaders = {
//     'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
//     'accept-encoding': 'gzip, deflate, br, zstd',
//     'accept-language': 'es-US,es-419;q=0.9,es;q=0.8',
//     'cache-control': 'no-cache',
//     'connection': 'keep-alive',
//     'cookie': '_fbp=fb.2.1777459318125.606386270407487764; ASP.NET_SessionId=wric5k11djbkg4frxx3o1q5k; BIGipServerP_tarjetasube=2452428204.47873.0000; _gid=GA1.3.255731483.1779573711; .SubeWebApp=sCgXBiA2McmGUwzS3CFaHW3WZW1yU4x9uru1CmGBMivy45Hae581mcYnpJLjmhVY3OqkhFxbcFK46kkIdvuKa-F1gOwxi9uRNbsCx1MkQmJaIyRpIVSMGJIy3smv6VRm3Qz2kgusZKJze4Z02egLNYaEzvmZKYqExH-Y9WGRSeWNSYXAR-xWbFSseJBWii-xRtVpRFnOVXdx3371cT02bCKkr90; _gat_UA-110526642-1=1; _ga_FTGKGN1QKK=GS2.1.s1779575919$o8$g1$t1779579310$j55$l0$h0; _ga=GA1.1.1025467165.1777459333',
//     'host': 'tarjetasube.sube.gob.ar',
//     'pragma': 'no-cache',
//     'referer': 'https://tarjetasube.sube.gob.ar/SubeWeb/Webforms/Account/Views/login.aspx?msg=1',
//     'sec-ch-ua': '"Chromium";v="148", "Google Chrome";v="148", "Not/A)Brand";v="99"',
//     'sec-ch-ua-mobile': '?0',
//     'sec-ch-ua-platform': '"Windows"',
//     'sec-fetch-dest': 'document',
//     'sec-fetch-mode': 'navigate',
//     'sec-fetch-site': 'same-origin',
//     'sec-fetch-user': '?1',
//     'upgrade-insecure-requests': '1',
//     'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'
// };

// // Script para automatizar login en SUBE usando puppeteer-extra y stealth
// const puppeteer = require('puppeteer-extra');
// const StealthPlugin = require('puppeteer-extra-plugin-stealth');

// puppeteer.use(StealthPlugin());

// (async () => {
//     const browser = await puppeteer.launch({ headless: false, defaultViewport: null });
//     const page = await browser.newPage();

//     // Setear user-agent y headers globales
//     await page.setUserAgent(customHeaders['user-agent']);
//     await page.setExtraHTTPHeaders({
//         'accept-language': customHeaders['accept-language'],
//         'accept': customHeaders['accept'],
//         'cache-control': customHeaders['cache-control'],
//         'pragma': customHeaders['pragma'],
//         'referer': customHeaders['referer'],
//         'sec-ch-ua': customHeaders['sec-ch-ua'],
//         'sec-ch-ua-mobile': customHeaders['sec-ch-ua-mobile'],
//         'sec-ch-ua-platform': customHeaders['sec-ch-ua-platform'],
//         'upgrade-insecure-requests': customHeaders['upgrade-insecure-requests'],
//         // 'cookie' y 'host' no se setean aquí
//     });

//     // Setear cookies manualmente
//     await page.setCookie(...customHeaders['cookie'].split('; ').map(pair => {
//         const [name, ...rest] = pair.split('=');
//         return {
//             name,
//             value: rest.join('='),
//             domain: 'tarjetasube.sube.gob.ar',
//             path: '/',
//         };
//     }));
//     // Interceptar requests para sobreescribir headers en cada request
//     await page.setRequestInterception(true);
//     page.on('request', req => {
//         // Clonar los headers y eliminar 'host' (no permitido por Puppeteer)
//         const overrides = { ...customHeaders };
//         delete overrides['host'];
//         // Solo sobreescribir headers para las requests del dominio
//         if (req.url().includes('tarjetasube.sube.gob.ar')) {
//             req.continue({ headers: { ...req.headers(), ...overrides } });
//         } else {
//             req.continue();
//         }
//     });

//     // Escuchar requests y capturar la que nos interesa
//     const targetUrl = 'https://tarjetasube.sube.gob.ar/SubeWeb//jsonPrivate/CardsWeb/GetMovements';
//     page.on('request', req => {
//         if (req.url().startsWith(targetUrl)) {
//             console.log('Headers de la request a GetMovements:');
//             console.log(req.headers());
//         }
//     });

//     await page.goto('https://tarjetasube.sube.gob.ar/SubeWeb/Webforms/Account/Views/login.aspx?msg=1', { waitUntil: 'networkidle2' });


//     // Esperar a que cargue el formulario de login (DNI, género, clave)
//     try {
//         await page.waitForSelector('#txtDocumento', { timeout: 10000 });
//         await page.waitForSelector('#txtPassword', { timeout: 10000 });
//         await page.waitForSelector('input[name="gender"]', { timeout: 10000 });
//     } catch (e) {
//         console.log('No se encontró el formulario de login.');
//         await browser.close();
//         return;
//     }

//     // Completar DNI
//     await page.type('#txtDocumento', '45688505', { delay: 50 });

//     // Seleccionar género (MASCULINO)
//     await page.evaluate(() => {
//         const radio = document.querySelector('input[name="gender"][value="M"]');
//         if (radio) radio.click();
//     });

//     // Completar clave
//     await page.type('#txtPassword', '1221', { delay: 50 });

//     // Click en el botón de ingresar (tiene data-ng-click="LoginRecaptcha()")
//     const loginBtn = await page.$('button[data-ng-click="LoginRecaptcha()"]');
//     if (loginBtn) {
//         await loginBtn.click();
//     } else {
//         console.log('No se encontró el botón de login.');
//         await browser.close();
//         return;
//     }

//     // Esperar a que pase algo: éxito, captcha o error
//     try {
//         // Esperar 10 segundos después de hacer login
//         await new Promise(resolve => setTimeout(resolve, 10000));

//         // Detectar captcha (iframe recaptcha visible o badge)
//         const captcha = await page.$('.g-recaptcha, iframe[src*="recaptcha"]');
//         if (captcha) {
//             console.log('Apareció un captcha.');
//             await browser.close();
//             return;
//         }

//         // Detectar login exitoso (mensaje de bienvenida o dashboard)
//         const delayMsg = await page.$eval('.alert-warning p', el => el.innerText).catch(() => null);
//         if (delayMsg && delayMsg.includes('Gracias por ingresar a tu cuenta')) {
//             console.log('Login exitoso (mensaje de bienvenida).');
//             await browser.close();
//             return;
//         }

//         // Detectar mensaje de error (alert-warning con ShowError visible)
//         const errorMsg = await page.$$eval('.alert-warning[aria-hidden="false"] p', els => els.map(e => e.innerText).join('\n')).catch(() => null);
//         if (errorMsg) {
//             console.log('Error de login:', errorMsg);
//         } else {
//             console.log('No se pudo determinar el resultado del login.');
//         }
//     } catch (e) {
//         console.log('Error durante el proceso:', e.message);
//     }
//     await browser.close();
// })();
