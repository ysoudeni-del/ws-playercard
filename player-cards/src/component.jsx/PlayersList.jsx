import React from 'react'
import { players } from '../players';
import PlayerCard from './PlayerCard';

const PlayersList = () => {
  return (
    <div className=" container d-flex justify-content-center flex-wrap gap-5 my-5 ">
      {players.map((player) => (
        <PlayerCard player={player} key={player.id} />
      ))}
    </div>
  );
}

export default PlayersList