import {test, expect} from "bun:test";
import {Keypair, Connection, LAMPORTS_PER_SOL, SystemProgram, PublicKey, Transaction} from '@solana/web3.js';
import { COUNTER_SIZE, schema } from "./types";
import * as borsh from 'borsh';

let adminAccount = Keypair.generate();
let dataAccount = Keypair.generate();
const PROGRAM_ID = new PublicKey("2pFpGCgBGswdKBEysCTZTS7uqd2i6RDZuGtSD5M4oRce");

test("Account is initialized" , async () => {
    const connection = new Connection("http://localhost:8899", "confirmed");
    const txn = await connection.requestAirdrop(adminAccount.publicKey, 5*LAMPORTS_PER_SOL);
    await connection.confirmTransaction(txn);
    const data = await connection.getAccountInfo(adminAccount.publicKey);
    console.log(data);

    const lamports = await connection.getMinimumBalanceForRentExemption(COUNTER_SIZE);

    const ctxn = SystemProgram.createAccount({
        fromPubkey : adminAccount.publicKey,
        newAccountPubkey : dataAccount.publicKey,
        lamports : lamports,
        space : COUNTER_SIZE,
        programId : PROGRAM_ID
    })

    const createTxn = new Transaction().add(ctxn);

    const res = await connection.sendTransaction(createTxn, [adminAccount, dataAccount]);
    await connection.confirmTransaction(res);

    console.log(dataAccount.publicKey.toBase58());


    const dataAccInfo = await connection.getAccountInfo(dataAccount.publicKey);

    const counter = borsh.deserialize(schema, dataAccInfo?.data);
    // console.log(counter.number);
    expect(counter.number).toBe(0);
})