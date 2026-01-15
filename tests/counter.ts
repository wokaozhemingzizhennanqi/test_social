// import * as anchor from "@coral-xyz/anchor";
// import {createHash} from "crypto";
// import {Program} from "@coral-xyz/anchor";
//
//
// describe("counter", () => {
//     const provider = anchor.AnchorProvider.env();
//     anchor.setProvider(provider);
//
//     const wallet = provider.wallet as anchor.Wallet;
//     const programId = new anchor.web3.PublicKey("7zik173HyL4cZn8XnjsZxW7gXC9ea3ECRhH18Dd8u6hV");
//     let counterPubKey: anchor.web3.PublicKey | null = null;
//
//     it("Is initialized!", async () => {
//         const counterKeypair = new anchor.web3.Keypair();
//         console.log(counterKeypair.publicKey.toString())
//         counterPubKey = counterKeypair.publicKey;
//         const discriminator = createHash("sha256")
//             .update("global:initialize")
//             .digest()
//             .subarray(0, 8);
//         const ix = new anchor.web3.TransactionInstruction({
//             programId,
//             keys: [
//                 {pubkey: wallet.publicKey, isSigner: true, isWritable: true},
//                 {pubkey: counterKeypair.publicKey, isSigner: true, isWritable: true},
//                 {pubkey: anchor.web3.SystemProgram.programId, isSigner: false, isWritable: false},
//             ],
//             data: Buffer.from(discriminator),
//         });
//         const tx = await provider.sendAndConfirm(
//             new anchor.web3.Transaction().add(ix),
//             [wallet.payer, counterKeypair],
//         );
//         console.log("initialize tx", tx);
//     });
//
//     it("increment counter", async () => {
//         const counterPubkey = new anchor.web3.PublicKey(counterPubKey);
//         Program.me.increment
//     })
//
//     it("reader counter", async () => {
//         if (!counterPubKey) {
//             throw new Error("counter account not initialized");
//         }
//         var publicKey = new anchor.web3.PublicKey(counterPubKey);
//         const accountInfo = await provider.connection.getAccountInfo(publicKey);
//         if (!accountInfo) {
//             throw new Error("counter account not found");
//         }
//         console.log(accountInfo)
//         const count = Number(accountInfo.data.readBigUInt64LE(8));
//         console.log("reader counter", counterPubKey.toBase58(), count);
//     });
// });
