const computeCurseFingerprint = (buffer: Uint8Array) => {
    // 1. Nettoyage des octets
    const bytes = new Uint8Array(buffer);
    const data = [];
    for (let i = 0; i < bytes.length; i++) {
        const b = bytes[i];
        if (!(b === 9 || b === 10 || b === 13 || b === 32)) {
            data.push(b);
        }
    }

    // 2. Calcul MurmurHash2 (32-bit)
    const m = 0x5bd1e995;
    const r = 24;
    const seed = 1;
    let h = seed ^ data.length;

    let i = 0;
    while (data.length - i >= 4) {
        let k = (data[i] & 0xff) | ((data[i + 1] & 0xff) << 8) | 
                ((data[i + 2] & 0xff) << 16) | ((data[i + 3] & 0xff) << 24);

        k = Math.imul(k, m);
        k ^= k >>> r;
        k = Math.imul(k, m);

        h = Math.imul(h, m) ^ k;
        i += 4;
    }

    // Gérer les octets restants (le "tail")
    switch (data.length - i) {
        case 3: h ^= (data[i + 2] & 0xff) << 16;
        case 2: h ^= (data[i + 1] & 0xff) << 8;
        case 1: h ^= (data[i] & 0xff);
                h = Math.imul(h, m);
    }

    h ^= h >>> 13;
    h = Math.imul(h, m);
    h ^= h >>> 15;

    return h >>> 0; // Convertir en entier non-signé
}

export default computeCurseFingerprint
