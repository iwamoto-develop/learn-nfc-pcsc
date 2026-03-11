const { NFC } = require('nfc-pcsc');

const nfc = new NFC(); // Create instance

nfc.on('reader', reader => {
    console.log(`${reader.reader.name} で待機中...`);

    reader.on('card', card => {
        console.log(`カードが検出されました:`, card);
    });

    reader.on('error', err => {
        console.error(`エラー: ${err}`);
    });

    reader.on('end', () => {
        console.log(`リーダーが切断されました`);
    });
});

nfc.on('error', err => {
    console.error(`NFCエラー: ${err}`);
});
