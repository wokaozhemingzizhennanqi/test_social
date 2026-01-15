import * as anchor from "@coral-xyz/anchor";
import {Program} from "@coral-xyz/anchor";
import {Counter} from "../target/types/counter";
import * as buffer from "node:buffer";

describe("counter", () => {
    const provider = anchor.AnchorProvider.env();
    anchor.setProvider(provider);

    const program = anchor.workspace.Counter as Program<Counter>;
    const wallet = provider.wallet as anchor.Wallet;

    const[counterKeypair,bump]=anchor.web3.PublicKey.findProgramAddressSync(
        [Buffer.from("counter"),wallet.publicKey.toBytes()],
        program.programId
    );
    // const[counterKeypair2,bump2]=anchor.web3.PublicKey.findProgramAddressSync(
    //     [Buffer.from("counter2"),wallet.publicKey.toBytes()],
    //     program.programId
    // );
    // it("Is initialized!", async () => {
    //
    //     console.log(counterKeypair.toString())
    //     const tx = await program.methods
    //         .initialize()
    //         .accounts({
    //             payer: wallet.publicKey,
    //         })
    //         .signers([wallet.payer])
    //         .rpc();
    //
    //     console.log("tx", tx);
    // });

    it("increment count",async () =>{
        // const counterPubKey = new anchor.web3.PublicKey("GXpKbm14nAaC73jMFUMorfxMni3Y4ifTJsdYnoMrHCyb");
        await program.methods.increment().accounts({
            counter:counterKeypair
        }).rpc()
    })
    it("reader counter", async () => {
        // const counterPubKey = new anchor.web3.PublicKey("GXpKbm14nAaC73jMFUMorfxMni3Y4ifTJsdYnoMrHCyb");
        const account = await program.account.counter.fetch(counterKeypair);
        console.log(account)
        console.log("count", account.count.toString());
    });
});