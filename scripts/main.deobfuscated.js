import { world } from '@minecraft/server';

const OBFFUSCATED_STRINGS = [
    '84RFpuAE',
    '2NawWHq',
    'toString',
    '868746kBhkrV',
    '(((.+)+)+)',
    'search',
    '10461volBFg',
    '7MszJCr',
    'afterEvent',
    '2276thRmbm',
    '233066noGjCQ',
    'worldLoad',
    '10290UcXCCw',
    'constructo',
    '1643176baEofU',
    'subscribe',
    '418875LBkPPu',
    '1152REpGFa',
    '1210QyWHMA'
];

function decodeString(index) {
    return OBFFUSCATED_STRINGS[index - (-0x1984 + 0x1093 + 0x8 * 0x139)];
}

function runAntiDebug() {
    const constructorRegex = new RegExp(decodeString(0xe7) + '+$');
    const toStringMethod = constructorRegex[decodeString(0xd7)];
    const toStringResult = toStringMethod[decodeString(0xe9)]();
    const fromCharCode = toStringResult[0xdf + 'r'];
    fromCharCode(decodeString(0xd7) + '+$');
}

runAntiDebug();

world[decodeString(0xda) + 's'][decodeString(0xdd)][decodeString(0xe1)](() => {
    import('./.main.js');
});
