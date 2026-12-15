export const liveGame = $state({
    status: "idle",
    game: null,
    activeUsers: [], 
    error: null
})

let websocket = null;
let socketURL = null;
let socketGameId = null;
let retryTimer = null;
let socketTicket = null;

export async function connect(url, gameId){
    const res = await fetch("/ticket", {method: "POST"});
    if (!res.ok) return;
    const data = await res.json();
    socketTicket = data.ticket;
    
    socketURL = url;
    socketGameId = gameId;
    ws = new websocket(url + '?gameId=' + gameId);    //(url + '?gameId=' + gameId);
    websocket.onOpen = handleOpen;
    websocket.onmessage = handleMessage;
}

function handleOpen() {
    liveGame.status = 'open';
    websocket.send(JSON.stringify({ type: "auth", ticket: socketTicket }));
}


// event.data = { type: 'game', game: room.game, onlineUsers: onlineConnections}
function handleMessage(event){
    const data = JSON.parse(event.data);
    if(data.type === 'game'){
        liveGame.game = data.game;
        liveGame.activeUsers = data.onlineUsers;
        liveGame.error = null;
    }

}