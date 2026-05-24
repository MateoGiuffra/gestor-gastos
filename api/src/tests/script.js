const datos = { "CardNumber": "6061261018792078", "DateFrom": "", "DateTo": "", "MovementType": "", "EntityLine": "" }

async function getMovements(headers) {
    try {
        const res = await fetch("https://tarjetasube.sube.gob.ar/SubeWeb//jsonPrivate/CardsWeb/GetMovements", {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(datos)
        });

        if (!res.ok) {
            console.error(`Error en la petición: ${res.status} ${res.statusText}`);
            const errorBody = await res.text();
            console.error('Cuerpo de la respuesta (error):', errorBody);
            return false;
        }

        const resClone = res.clone();

        try {
            const responseData = await res.json();
            console.log('Habemus json: ', responseData);
            return true; // Indicar éxito
        } catch (jsonError) {
            console.error('Error al analizar la respuesta JSON:', jsonError.message);
            console.log('Tratando con text');
            try {
                const textData = await resClone.text();
                console.log('Respuesta como texto:', textData.substring(0, 500)); // Muestra los primeros 500 caracteres
            } catch (textError) {
                console.error('Error al leer la respuesta como texto:', textError);
            }
            return false; // Indicar fallo
        }

    } catch (error) {
        console.error('Falló la ejecución del fetch:', error);
        return false; // Indicar fallo
    }
}

const allHeaders = {
    '__requestref': 'SrcRefW',
    '__requestverificationsource': 'yvpWV6BFQ58yLJyYpv420RqD2Ain8Lcwk-4ifsZe1JTluD4fdooxgCpLX25Rq6tOd4YZWjNa_c3uobZc3aPxNsSxuys1',
    '__requestverificationtoken': '3XzlRunzPgBVX2snce8T1t9qrjgwBJqNuhhdMfxwj9CexcWA9xMKtBTCMZtf5aGvtHHVstsSYfOr7HxY6LdirDSOD1OZzt63QoLMwayOl5Fi_R6OhoGVZo__01j4NHFWgOmeWg2',
    'accept': 'application/json, text/plain, */*',
    'accept-encoding': 'gzip, deflate, br, zstd',
    'accept-language': 'es-US,es-419;q=0.9,es;q=0.8',
    'cache-control': 'no-cache',
    'connection': 'keep-alive',
    'content-length': '93',
    'content-type': 'application/json;charset=UTF-8',
    'cookie': '_fbp=fb.2.1777459318125.606386270407487764; ASP.NET_SessionId=wric5k11djbkg4frxx3o1q5k; BIGipServerP_tarjetasube=2452428204.47873.0000; _gid=GA1.3.255731483.1779573711; _gat_UA-110526642-1=1; _ga=GA1.1.1025467165.1777459333; .SubeWebApp=_8xyedJ4X5gnDuAz4LNAVXQqck2t8kB1kvrM-p3QJWa9tZXFKgfWicSB_Z0l-CkBxLsd9tWc83tw50587uPrCOv1yubxWGaFDNc_W1wjOaY5G6oNHyCR5wuK834ikB6P6GNLSBjPnsKvaHadpceDM7w2QVOyVBj95Ms3_VmbAoCb6HlBOMk06iGWE0s2JZVqCftGxXKOxTflqhEGTyIl-Z9JdeU; _ga_FTGKGN1QKK=GS2.1.s1779575919$o8$g1$t1779577986$j47$l0$h0',
    'host': 'tarjetasube.sube.gob.ar',
    'origin': 'https://tarjetasube.sube.gob.ar',
    'pragma': 'no-cache',
    'referer': 'https://tarjetasube.sube.gob.ar/SubeWeb/Webforms/Admin/Views/miSUBE.aspx',
    'sec-ch-ua': '"Chromium";v="148", "Google Chrome";v="148", "Not/A)Brand";v="99"',
    'sec-ch-ua-mobile': '?0',
    'sec-ch-ua-platform': '"Windows"',
    'sec-fetch-dest': 'empty',
    'sec-fetch-mode': 'cors',
    'sec-fetch-site': 'same-origin',
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'
};

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
    const headerKeys = Object.keys(allHeaders);
    let currentHeaders = {};

    for (const key of headerKeys) {
        currentHeaders[key] = allHeaders[key];

        const success = await getMovements(currentHeaders);

        if (success) {
            console.log('\n\n--- ÉXITO ---');
            console.log('La combinación mínima de headers que funcionó es:');
            console.log(Object.keys(currentHeaders));
            return; // Termina la ejecución
        }

        await sleep(1000); // Espera 1 segundo
    }

    console.log('\n\n--- FIN ---');
    console.log('No se pudo obtener una respuesta JSON con ninguna combinación de headers individual.');
}

// getMovements(allHeaders)
main()

