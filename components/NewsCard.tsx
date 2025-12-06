import React from 'react';
import { Article } from '../types';
import { ExternalLink, Calendar } from 'lucide-react';

interface NewsCardProps {
  article: Article;
  isSelected: boolean;
  onToggle: (id: string) => void;
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, isSelected, onToggle }) => {
  return (
    <div 
      id={`article-${article.id}`} 
      className={`
        bg-white border rounded-lg p-5 shadow-sm transition-all duration-200 flex flex-col h-full group relative scroll-mt-32
        ${isSelected ? 'border-blue-500 ring-1 ring-blue-500 bg-blue-50/10' : 'border-gray-200 hover:shadow-md'}
      `}
    >
      <div className="flex gap-4 mb-2">
        {/* Checkbox Area */}
        <div className="pt-1 flex-shrink-0">
          <input 
            type="checkbox" 
            checked={isSelected}
            onChange={() => onToggle(article.id)}
            className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
          />
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-4">
            <h3 className="text-gray-900 font-bold text-lg leading-tight group-hover:text-blue-700 transition-colors">
              <a href={article.url} target="_blank" rel="noopener noreferrer">
                {article.headline}
              </a>
            </h3>
            <a 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex-shrink-0 text-gray-400 group-hover:text-blue-500 transition-colors"
            >
                <ExternalLink size={18} />
            </a>
          </div>
          
          <div className="flex items-center text-gray-500 text-xs font-medium mt-2 mb-3">
            <Calendar size={14} className="mr-1.5" />
            <span>{article.date}</span>
          </div>
          
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            {article.summary}
          </p>
          
          <div className="pt-3 border-t border-gray-100">
            <a 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            >
              Read full story &rarr;
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};