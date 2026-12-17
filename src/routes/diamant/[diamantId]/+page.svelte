<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { liveGame, connect, sendMessage } from "#lib/diamantSocket.svelte.js";

  let props = $props();
  //let game = $state(props.data.game);
  let data = props.data;

  function start() {
    connect(data.socketUrl, page.params.diamantId);
    return; //handle when user leaves
  }

  //this is a placeholder
  function play(choice) {
    sendMessage({ type: "move", choice: choice });
  }

  onMount(start);

  //   export const liveGame = $state({
  //     status: "idle",
  //     game: null,
  //     activeUsers: [],
  //     error: null
  // })
</script>

<h1>individual game goes here</h1>

{#if liveGame.activeUsers.length > 0}
  <p>
    Online: {liveGame.activeUsers.join(", ")}
  </p>
{/if}

<button onclick={() => sendMessage({ type: "start" })}>Start</button>
<button onclick={() => sendMessage({ type: "move", choice: "stay" })}>
  Stay
</button>
<button onclick={() => sendMessage({ type: "move", choice: "leave" })}>
  Leave
</button>

{#if liveGame.game}
  {@const g = liveGame.game}

  <h2>The cave</h2>
  <p>Gems left on the path: {g.path}</p>
  {#if g.expeditionOver}
    <p><strong>The expedition is over.</strong></p>
  {/if}

  <h3>Cards revealed</h3>
  <ol>
    {#each g.revealed as card}
      <li>
        {card.type === "treasure"
          ? `Treasure: ${card.value} gems`
          : `Hazard: ${card.event}`}
      </li>
    {/each}
  </ol>

  <h3>Players</h3>
  <ul>
    {#each g.players as p}
      <li>
        {p.id}: {p.inCave ? "in the cave" : "left"}, sack {p.sack}, chest {p.chest ??
          "hidden"}
      </li>
    {/each}
  </ul>
{/if}

<pre>{JSON.stringify(liveGame.game, null, 2)}</pre>
