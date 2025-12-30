import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Tododapp } from "../target/types/tododapp";
import { PublicKey } from "@solana/web3.js";
import { assert } from "chai";

describe("tododapp", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.tododapp as Program<Tododapp>;
  const wallet= provider.wallet;
  let TodoPDA: anchor.web3.PublicKey;
  before(async()=>{
    [TodoPDA]= PublicKey.findProgramAddressSync(
      [Buffer.from("todo"),wallet.publicKey.toBuffer()],
      program.programId
    );
    

  })
  it("Create todo", async () => {
    // Add your test here.
    const content="my first todo item"
    const tx = await program.methods
    .initialize(content)
    .accounts(
      {
        todo: TodoPDA,
        authority: wallet.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      }
    )
    .rpc();
    const todoAccount= await program.account.todo.fetch(TodoPDA);
    assert.equal(todoAccount.content,content);
    assert.equal(todoAccount.authority.toBase58(),wallet.publicKey.toBase58());
    assert.equal(todoAccount.completed,false);
    console.log("Your transaction signature", tx);
  });
  it("Toggle todo", async () => {
    // Add your test here.
    
    const tx = await program.methods
    .toggleComplete()
    .accounts(
      {
        todo: TodoPDA,
        authority: wallet.publicKey,
      }
    )
    .rpc();
    const todoAccount= await program.account.todo.fetch(TodoPDA);
    assert.equal(todoAccount.completed,true),
    console.log("Your transaction signature 2 ", tx);
  });
  it("Delete todo", async () => {
    // Add your test here.
    
    const tx = await program.methods
    .deleteTodo()
    .accounts(
      {
        todo: TodoPDA,
        authority: wallet.publicKey,
      }
    )
    .rpc();
       try {
      await program.account.todo.fetch(todoPDA);
      assert.fail("Todo account should be deleted");
    } catch (err) {
      assert.ok("Account closed successfully");
    }
    console.log("Your transaction signature 2 ", tx);
  });
});
