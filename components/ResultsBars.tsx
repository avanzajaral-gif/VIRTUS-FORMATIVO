import React from 'react';
import { Scores, Temperament } from '../types';
import { TEMPERAMENT_DATA } from '../constants';

interface ResultsBarsProps {
  scores: Scores;
  dominantTemperament: Temperament;
  secondaryTemperament: Temperament;
}

const ResultsBars: React.FC<ResultsBarsProps> = ({ scores, dominantTemperament, secondaryTemperament }) => {
  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);

  const sortedScores = (Object.entries(scores) as [Temperament, number][])
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA);

  return (
    <div>
      {sortedScores.map(([temperament, score]) => {
        const percentage = totalScore > 0 ? Math.round((score / totalScore) * 100) : 0;
        const temperamentInfo = TEMPERAMENT_DATA[temperament];
        const isDominant = temperament === dominantTemperament;
        const isSecondary = temperament === secondaryTemperament;
        
        const barColor = isDominant || isSecondary ? temperamentInfo.color : 'bg-gray-600';
        const textColor = isDominant ? temperamentInfo.color.replace('bg-','text-') : 'text-white';
        const label = isDominant ? 'Dominante' : isSecondary ? 'Complementario' : '';

        return (
          <div key={temperament} className="mb-4 last:mb-0">
            <div className="flex justify-between items-center mb-1">
              <span className={`font-bold ${textColor}`}>{temperament}</span>
              {label && <span className={`text-xs font-semibold ${isDominant ? 'bg-yellow-400 text-gray-900' : 'bg-gray-500 text-white'} px-2 py-0.5 rounded-full`}>{label}</span>}
            </div>
            <div className="flex items-center">
              <div className="w-full bg-gray-700 rounded-full h-4">
                <div
                  className={`${barColor} h-4 rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <span className="ml-4 font-semibold text-lg w-12 text-right">{percentage}%</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ResultsBars;
