use borsh::{BorshDeserialize,BorshSerialize};
use solana_program::{
    account_info::{next_account_info, AccountInfo},
    entrypoint ::ProgramResult,
    msg,
    pubkey::Pubkey,
    entrypoint
};

#[derive(BorshDeserialize,BorshSerialize,Debug)]
struct Counter{
    number : u8
}

#[derive(BorshDeserialize,BorshSerialize)]
enum CounterInstruction {
    Increment(u8),
    Decrement(u8)
}

entrypoint!(process_instruction);

pub fn process_instruction(
    _program_id : &Pubkey,
    accounts : &[AccountInfo],
    instruction_data : &[u8],
) -> ProgramResult {

    let account = next_account_info(&mut accounts.iter())?;
    let mut counter = Counter::try_from_slice(&account.data.borrow())?;

    match CounterInstruction::try_from_slice(instruction_data)? {
        CounterInstruction::Increment(amount) => {
            counter.number += amount;
        }
        CounterInstruction::Decrement(amount) => {
            counter.number -= amount;
        }
    }

    counter.serialize(&mut *account.data.borrow_mut())?;
    msg!("Counter updated to {}", counter.number);

    Ok(())
}