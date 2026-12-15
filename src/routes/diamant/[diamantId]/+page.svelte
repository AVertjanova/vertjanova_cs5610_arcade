<script>
  import { onMount } from "svelte";
  import { page } from "$app/state";
  import { liveGame, connect } from "#lib/diamantSocket.svelte.js";

  let props = $props;
  let game = $state(props.data.game);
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
</script>

<h1>individual game goes here</h1>
{#if liveGame.game}
  <p>
    Online: {liveGame.activeUsers.join(", ")}
  </p>
{/if}
