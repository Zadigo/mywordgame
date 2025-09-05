import random
import dataclasses
from typing import List

from quart import Websocket


@dataclasses.dataclass
class Player:
    name: str
    eliminated: bool = False
    score: int = 0
    word: str = None
    position: int = 0
    is_spy: bool = False
    is_undercover: bool = False
    is_civilian: bool = False
    is_mr_white: bool = False


class Rules:
    async def before_start(self, players: List[Player]):
        expected_mr_white = 1
        expected_undercover = 2


class Game(Rules):
    players: List[Player] = []

    def __init__(self, websocket: Websocket):
        self.game_started: bool = False
        self.player_roles_activated: bool = False
        self.current_index: int = 0
        self.previous_index: int = 0
        self.websocket = websocket
        self.current_word: dict[str, str | list[str]] = None

    @property
    def can_start(self):
        return all([
            self.game_started,
            self.number_of_active_players >= 3,
            self.current_word is not None
        ])

    @property
    def number_of_players(self) -> int:
        """Returns the total number of players
        in the game"""
        return len(self.players)

    @property
    def number_of_active_players(self) -> int:
        return sum(1 for x in self.players if not x.eliminated)

    @property
    def current_player(self):
        return self.players[self.current_index]

    @property
    def random_index(self):
        return random.randint(0, self.number_of_active_players - 1)

    async def create_player(self, name: str, **params: str | bool):
        params.update({
            'name': name,
            'position': 0,
        })

        if self.players:
            last_player = self.players[-1]
            params['position'] = last_player.position + 1

        self.players.append(Player(**params))

        await self.websocket.send_json({
            'action': 'create_player',
            'player': dataclasses.asdict(self.players[-1])
        })

    async def create_mr_white(self, name: str):
        self.create_player(name, is_mr_white=True)

    async def create_undercover(self, name: str):
        self.create_player(name, is_undercover=True)

    async def create_civilian(self, name: str):
        self.create_player(name, is_civilian=True)

    async def start(self):
        result = self.random_index
        self.current_index = result
        self.previous_index = result
        self.game_started = True
        await self.websocket.send_json({'action': 'game_started'})

    async def next_turn(self):
        result = (self.current_index + 1) % self.number_of_active_players
        self.current_index = result

        await self.websocket.send_json({
            'action': 'next_turn',
            'current_index': self.current_index,
            'current_player': dataclasses.asdict(self.current_player)
        })

    async def guess(self, guessed_word: str):
        """When Mr. White is eliminated, he has to guess the word
        that the civilians had"""
        if self.game_started and self.current_word is not None:
            word = self.current_word['word']
            return guessed_word == word
        return False

    async def eliminate(self, player_name: str):
        if self.game_started and self.can_start:
            player = next(
                (
                    player for player in self.players
                    if player.name == player_name
                ),
                None
            )

            if player is not None:
                player.eliminated = True

            await self.websocket.send_json({
                'action': 'eliminate',
                'player': dataclasses.asdict(player)
            })


# g = Game()
# g.create_player('Alice')
# g.next_turn()
# print(g.current_index)
# g.next_turn()
# print(g.current_index)
