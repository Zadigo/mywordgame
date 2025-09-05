from quart import Quart, websocket
from game.base import Game

app = Quart(__file__)


@app.websocket('ws/game')
async def game():
    await websocket.accept()

    game_is_running = True

    instance = Game(websocket)

    while game_is_running:
        try:
            message: dict[str, str] = await websocket.receive_json()
            action = message['action']

            if action == 'start_game':
                await instance.start()

            if action == 'next_turn':
                await instance.next_turn()

            if action == 'elimination':
                await instance.eliminate(message['player_name'])

            if action == 'score_points':
                await instance.score_points(message['player_name'], message['points'])

            # Here you can add logic to handle the game state
            # For example, you could broadcast the message to all connected clients
            await websocket.send(f"Echo: {message}")
        except Exception as e:
            print(f"Error: {e}")


if __name__ == '__main__':
    app.run(debug=True)
