use anchor_lang::prelude::*;

declare_id!("Atm8YGyNHHeLAyD1471ck7k7ErkVhw5cmvoi8WYnEkVc");

#[program]
pub mod tododapp {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>, content: String) -> Result<()> {
        let todo = &mut ctx.accounts.todo;
        todo.authority = ctx.accounts.authority.key();
        todo.content = content;
      
        todo.completed = false;
        Ok(())
    }

    pub fn toggle_complete(ctx: Context<ToggleComplete>) -> Result<()> {
        let todo = &mut ctx.accounts.todo;
        todo.completed = !todo.completed;
        Ok(())
    }

    pub fn delete_todo(_ctx: Context<DeleteTodo>) -> Result<()> {
        Ok(())
    }
}
#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = authority,
        space = Todo::LEN,
        seeds = [b"todo", authority.key().as_ref()],
        bump
    )]
    pub todo: Account<'info, Todo>,

    #[account(mut)]
    pub authority: Signer<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct ToggleComplete<'info> {
    #[account(
        mut,
        seeds = [b"todo", authority.key().as_ref()],
        bump,
        has_one = authority
    )]
    pub todo: Account<'info, Todo>,

    pub authority: Signer<'info>,
}

#[derive(Accounts)]
pub struct DeleteTodo<'info> {
    #[account(
        mut,
        close = authority,
        seeds = [b"todo", authority.key().as_ref()],
        bump,
        has_one = authority
    )]
    pub todo: Account<'info, Todo>,

    pub authority: Signer<'info>,
}
#[account]
pub struct Todo {
    pub authority: Pubkey,
    pub content: String,
    pub completed: bool,
}

impl Todo {
    pub const LEN: usize =
        8 +  // discriminator
        32 + // authority
        4 + 280 + // String
        1; // bool
}
