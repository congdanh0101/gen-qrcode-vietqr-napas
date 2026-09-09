class VietQR {
    constructor() {
        this.payloadFormatIndicator = "000201";
        this.pointOfInitiationMethod = "010212";
        this.guid = "0010A000000727";
        this.serviceCode = "0208QRIBFTTA";
        this.transactionCurrency = "5303704";
        this.countryCode = "5802VN";
        this.consumerAccountInformation = "";
        this.transactionAmount = "";
        this.additionalDataFieldTemplate = "";
        this.bin = "";
    }

    formatLen(str) {
        const len = str.toString().length;
        return len < 10 ? `0${len}` : len.toString();
    }

    setTransactionAmount(money) {
        if (!money) return this;
        const val = money.toString();
        this.transactionAmount = `54${this.formatLen(val)}${val}`;
        return this;
    }

    setBeneficiaryOrganization(bin, accountNo) {
        this.bin = bin ? bin.toString() : "";
        const acquier = `00${this.formatLen(bin)}${bin}`;
        const consumer = `01${this.formatLen(accountNo)}${accountNo}`;
        const tag01Value = `${acquier}${consumer}`;
        const tag01 = `01${this.formatLen(tag01Value)}${tag01Value}`;
        const id38Value = `${this.guid}${tag01}${this.serviceCode}`;
        this.consumerAccountInformation = `38${this.formatLen(id38Value)}${id38Value}`;
        return this;
    }

    setAdditionalDataFieldTemplate(content) {
        let tag08 = content ? `08${this.formatLen(content)}${content}` : "";
        let tag05 = (this.bin && this.bin.includes("971025")) ? `0515MOMOW2W21786354` : "";
        const tag62Value = `${tag05}${tag08}`;
        if (tag62Value) this.additionalDataFieldTemplate = `62${this.formatLen(tag62Value)}${tag62Value}`;
        return this;
    }

    calcCRC(str) {
        const crcTable = [
            0x0000, 0x1021, 0x2042, 0x3063, 0x4084, 0x50a5, 0x60c6, 0x70e7, 0x8108, 0x9129, 0xa14a, 0xb16b, 0xc18c, 0xd1ad, 0xe1ce, 0xf1ef,
            0x1231, 0x0210, 0x3273, 0x2252, 0x52b5, 0x4294, 0x72f7, 0x62d6, 0x9339, 0x8318, 0xb37b, 0xa35a, 0xd3bd, 0xc39c, 0xf3ff, 0xe3de,
            0x2462, 0x3443, 0x0420, 0x1401, 0x64e6, 0x74c7, 0x44a4, 0x5485, 0xa56a, 0xb54b, 0x8528, 0x9509, 0xe5ee, 0xf5cf, 0xc5ac, 0xd58d,
            0x3653, 0x2672, 0x1611, 0x0630, 0x76d7, 0x66f6, 0x5695, 0x46b4, 0xb75b, 0xa77a, 0x9719, 0x8738, 0xf7df, 0xe7fe, 0xd79d, 0xc7bc,
            0x48c4, 0x58e5, 0x6886, 0x78a7, 0x0840, 0x1861, 0x2802, 0x3823, 0xc9cc, 0xd9ed, 0xe98e, 0xf9af, 0x8948, 0x9969, 0xa90a, 0xb92b,
            0x5af5, 0x4ad4, 0x7ab7, 0x6a96, 0x1a71, 0x0a50, 0x3a33, 0x2a12, 0xdbfd, 0xcbdc, 0xfbbf, 0xeb9e, 0x9b79, 0x8b58, 0xbb3b, 0xab1a,
            0x6ca6, 0x7c87, 0x4ce4, 0x5cc5, 0x2c22, 0x3c03, 0x0c60, 0x1c41, 0xedae, 0xfd8f, 0xcdec, 0xddcd, 0xad2a, 0xbd0b, 0x8d68, 0x9d49,
            0x7e97, 0x6eb6, 0x5ed5, 0x4ef4, 0x3e13, 0x2e32, 0x1e51, 0x0e70, 0xff9f, 0xefbe, 0xdfdd, 0xcffc, 0xbf1b, 0xaf3a, 0x9f59, 0x8f78,
            0x9188, 0x81a9, 0xb1ca, 0xa1eb, 0xd10c, 0xc12d, 0xf14e, 0xe16f, 0x1080, 0x00a1, 0x30c2, 0x20e3, 0x5004, 0x4025, 0x7046, 0x6067,
            0x83b9, 0x9398, 0xa3fb, 0xb3da, 0xc33d, 0xd31c, 0xe37f, 0xf35e, 0x02b1, 0x1290, 0x22f3, 0x32d2, 0x4235, 0x5214, 0x6277, 0x7256,
            0xb5ea, 0xa5cb, 0x95a8, 0x8589, 0xf56e, 0xe54f, 0xd52c, 0xc50d, 0x34e2, 0x24c3, 0x14a0, 0x0481, 0x7466, 0x6447, 0x5424, 0x4405,
            0xa7db, 0xb7fa, 0x8799, 0x97b8, 0xe75f, 0xf77e, 0xc71d, 0xd73c, 0x26d3, 0x36f2, 0x0691, 0x16b0, 0x6657, 0x7676, 0x4615, 0x5634,
            0xd94c, 0xc96d, 0xf90e, 0xe92f, 0x99c8, 0x89e9, 0xb98a, 0xa9ab, 0x5844, 0x4865, 0x7806, 0x6827, 0x18c0, 0x08e1, 0x3882, 0x28a3,
            0xcb7d, 0xdb5c, 0xeb3f, 0xfb1e, 0x8bf9, 0x9bd8, 0xabbb, 0xbb9a, 0x4a75, 0x5a54, 0x6a37, 0x7a16, 0x0af1, 0x1ad0, 0x2ab3, 0x3a92,
            0xfd2e, 0xed0f, 0xdd6c, 0xcd4d, 0xbdaa, 0xad8b, 0x9de8, 0x8dc9, 0x7c26, 0x6c07, 0x5c64, 0x4c45, 0x3ca2, 0x2c83, 0x1ce0, 0x0cc1,
            0xef1f, 0xff3e, 0xcf5d, 0xdf7c, 0xaf9b, 0xbfba, 0x8fd9, 0x9ff8, 0x6e17, 0x7e36, 0x4e55, 0x5e74, 0x2e93, 0x3eb2, 0x0ed1, 0x1ef0
        ];
        var crc = 0xffff;
        for (var i = 0; i < str.length; i++) {
            let c = str.charCodeAt(i);
            if (c > 255) throw new RangeError();
            let j = (c ^ (crc >> 8)) & 0xff;
            crc = (crcTable[j] ^ (crc << 8)) & 0xffff;
        }
        return crc;
    }

    build() {
        const rawData = [
            this.payloadFormatIndicator,
            this.pointOfInitiationMethod,
            this.consumerAccountInformation,
            this.transactionCurrency,
            this.transactionAmount,
            this.countryCode,
            this.additionalDataFieldTemplate,
            "6304"
        ].join("");
        let crc = this.calcCRC(rawData).toString(16).toUpperCase().padStart(4, '0');
        return rawData + crc;
    }
}

async function runGenerator() {
    const params = new URLSearchParams(window.location.search);
    const bin = null;
    const searchBank = params.get('bank'); // 970436
    const account = params.get('account');
    const amount = params.get('amount') || "";
    const content = params.get('content') || "";
    const type = params.get('type')
    var bank = null;

    
    try {
        const response = await fetch('listBankNapas.json');
        if (!response.ok) throw new Error("Could not load bank list");
        
        const listBankData = await response.json();
        bank = listBankData.find(item => (item.bin && item.bin.toUpperCase() === searchBank.toUpperCase())
                || (item.name && item.name.toUpperCase() === searchBank.toUpperCase())
                || (item.shortName && item.shortName.toUpperCase() === searchBank.toUpperCase())
                || (item['short_name'] && item['short_name'].toUpperCase() === searchBank.toUpperCase())
                || (item.code && item.code.toUpperCase() === searchBank.toUpperCase())
                || (item['swift_code'] && item['swift_code'].toUpperCase() === searchBank.toUpperCase()));
        console.log(bank)
        if (!bank) {
            document.body.innerHTML = `Error: Bank BIN "${searchBank}" is not supported or invalid.`;
            document.body.style.color = "red";
            return;
        }
    } catch (error) {
        document.body.innerHTML = "Error: System could not verify bank list.";
        return;
    }

    if (!bank || !account) {
        document.body.innerHTML = "Error generate QRCode VietQR - Napas";
        return;
    }

    const vietqr = new VietQR();
    if('card' === type){
        vietqr.serviceCode = '0208QRIBFTTC'
    }
    
    const qrString = vietqr
        .setBeneficiaryOrganization(bank.bin, account)
        .setTransactionAmount(amount)
        .setAdditionalDataFieldTemplate(content)
        .build();

    console.log(`qrStream: ${qrString}`)

    const qrSize = 475;
    const padding = 25;
    const headerHeight = 40; 
    const footerHeight = 90;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = qrSize + (padding * 2);
    canvas.height = headerHeight + qrSize + footerHeight;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // const drawBankLogo = () => {
    //     return new Promise(res => {
    //         const img = new Image();
    //         img.src = bank.logo; 
    //         img.onload = () => {
    //             const maxH = 80; // Logo ngân hàng to hơn (trước là 80)
    //             const scale = maxH / img.height;
    //             const dW = img.width * scale;
    //             const dH = img.height * scale;
    //             ctx.drawImage(img, (canvas.width - dW) / 2, (headerHeight - dH) / 2, dW, dH);
    //             res();
    //         };
    //         img.onerror = () => res();
    //     });
    // };

    const tempDiv = document.createElement('div');
    new QRCode(tempDiv, {
        text: qrString,
        width: qrSize,
        height: qrSize,
        correctLevel: QRCode.CorrectLevel.L
    });

    await new Promise(r => setTimeout(r, 150));
    const qrCanvas = tempDiv.querySelector('canvas');
    ctx.drawImage(qrCanvas, padding, headerHeight);

    const drawLogosWithDivider = () => {
        return new Promise(async (resolve) => {
            const logoVietQR = new Image();
            const logoNapas = new Image();
            // Các logo nội bộ trong cùng project không cần crossOrigin
            logoVietQR.src = 'image_logo/VietQR_Logo.png';
            logoNapas.src = 'image_logo/Napas_Logo.png';

            await Promise.all([
                new Promise(r => logoVietQR.onload = r),
                new Promise(r => logoNapas.onload = r)
            ]);

            const targetHeight = 55;
            const centerY = headerHeight + qrSize + (footerHeight / 2);
            const centerX = canvas.width / 2;
            const w1 = logoVietQR.width * (targetHeight / logoVietQR.height);
            const w2 = logoNapas.width * (targetHeight / logoNapas.height) * 1.25;

            ctx.drawImage(logoVietQR, centerX - 50 - w1, centerY - (targetHeight / 2), w1, targetHeight);
            ctx.drawImage(logoNapas, centerX + 25, centerY - (targetHeight / 2), w2, targetHeight);

            // ctx.beginPath();
            // ctx.moveTo(centerX, centerY - 40);
            // ctx.lineTo(centerX, centerY + 40);
            // ctx.lineWidth = 3;
            // ctx.strokeStyle = "#0c0c0c";
            // ctx.stroke();
            resolve();
        });
    };

    await Promise.all([
            // drawBankLogo(),
         drawLogosWithDivider()
        ]);

    const imageData = canvas.toDataURL("image/png"); // Hết lỗi
    document.body.innerHTML = ''; 
    document.body.style.cssText = "margin:0; display:flex; justify-content:center; align-items:center; min-height:100vh; background:#000000;";
    console.log(`imageData: ${imageData}`)
    const finalImg = document.createElement('img');
    finalImg.src = imageData;
    finalImg.style.cssText = "max-width:100%; box-shadow: 0 4px 15px rgba(0,0,0,0.1);";
    document.body.appendChild(finalImg);
}

window.onload = runGenerator;