<script>
  let props = $props();
  let games = props.data.games;
</script>

<h1>Battleship game goes here</h1>

<div class="list">
  {#each games as game, rowIdx}
    <div>
      <a href={`/battleship/${game._id}`}>Game ID {game._id}</a>
    </div>
  {/each}
</div>
