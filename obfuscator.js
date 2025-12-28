module.exports = {
    compact: true,
    controlFlowFlattening: true, // Makes code logic "spaghetti"
    controlFlowFlatteningThreshold: 1,
    deadCodeInjection: true, // Adds fake code
    deadCodeInjectionThreshold: 1,
    debugProtection: true, // Freezes browser dev tools
    debugProtectionInterval: 4000,
    disableConsoleOutput: true, // No console.log allowed
    identifierNamesGenerator: 'hexadecimal', // Turns variables into _0x5a3f
    log: false,
    numbersToExpressions: true, // Turns 123 into (0x12 + 0x5)
    renameGlobals: false,
    selfDefending: true, // Code breaks if formatted
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 5,
    stringArray: true,
    stringArrayEncoding: ['rc4'], // Encrypts strings
    stringArrayThreshold: 1,
    target: 'browser-no-eval'
};