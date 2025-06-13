import * as borsh from 'borsh';

export class CounterAccount {
    number : number;

    constructor({count} : {count : number}) {
        this.number = count;
    }
}

export const schema : borsh.Schema = {
    struct : {
        number : 'u8'
    }
}

export const COUNTER_SIZE = borsh.serialize(schema, new CounterAccount({count : 0})).length;

// console.log(borsh.serialize(schema, new CounterAccount({count : 300})).length);  // 1 byte = 8 bits , bcz u8