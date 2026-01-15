use anchor_lang::prelude::*;

declare_id!("7zik173HyL4cZn8XnjsZxW7gXC9ea3ECRhH18Dd8u6hV");

#[program]
pub mod counter {
    use super::*;

    pub fn initialize(_ctx: Context<InitializeCounter>) -> Result<()> {
        Ok(())
    }

    pub fn increment(ctx: Context<Increment>) -> Result<()> {
        ctx.accounts.counter.count = ctx.accounts.counter.count.checked_add(1).unwrap();
        Ok(())
    }
}

#[derive(Accounts)]
pub struct InitializeCounter<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,

    #[account(
        init,
        payer = payer,
        space = 8 + 8,
        seeds = [b"counter",payer.key().as_ref()],
        bump,
    )]
    pub counter: Account<'info, Counter>,



    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Increment<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
}

#[account]
pub struct Counter {
    pub count: u64,
}