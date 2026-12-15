<script>
  import { page } from "$app/state";

  let props = $props();
  let game = $state(props.data.game);

  //do i need to send the user name here?
  async function selectMove(row, col) {
    const res = await fetch(page.url.pathname + "/shots", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        row: row,
        col: col,
        battleshipId: page.params.battleshipId,
      }),
    });

    if (res.ok) {
      const updatedBoardResponse = await fetch(page.url.pathname, {
        method: "GET",
      });
      if (updatedBoardResponse.ok) {
        const gameJson = await updatedBoardResponse.json();
        console.log(gameJson);
        game = gameJson;
      }
    }

    let error = res.ok ? "" : body.message;
  }
</script>

<!-- <pre>{JSON.stringify(game, null, 2)}</pre> -->

<h1>battleship gameId: {game._id}</h1>
<div class="page">
  <div class="board">
    {#each game.board1 as row, rowIdx}
      {#each game.board1[rowIdx] as value, colIdx}
        <button class="cell" onclick={() => selectMove(rowIdx, colIdx)}>
          {value}
        </button>
      {/each}
    {/each}
  </div>

  <div class="board">
    {#each game.board2 as row, rowIdx}
      {#each game.board2[rowIdx] as value, colIdx}
        <button class="cell" onclick={() => selectMove(rowIdx, colIdx)}>
          {value}
        </button>
      {/each}
    {/each}
  </div>
</div>

<style>
  .page {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  .board {
    display: grid;
    grid-template-columns: repeat(10, 20px);
    grid-template-rows: repeat(10, 20px);
  }
  .cell {
    border: solid black 1px;
  }
</style>
