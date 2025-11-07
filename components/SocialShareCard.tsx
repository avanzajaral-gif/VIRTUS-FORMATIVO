import React, { useRef, useState, useCallback } from 'react';
import { toPng } from 'html-to-image';
import { TwitterIcon, FacebookIcon, LinkedinIcon, WhatsappIcon, LinkIcon, DownloadIcon } from './icons';
import { Temperament, TemperamentInfo } from '../types';

interface SocialShareCardProps {
  temperamentInfo: TemperamentInfo;
  imageUrl: string | null;
}

const SocialShareCard: React.FC<SocialShareCardProps> = ({ temperamentInfo, imageUrl }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCopied, setIsCopied] = useState(false);

  const shareText = `¡Hice el test de los Cuatro Temperamentos y mi personalidad dominante es ${temperamentInfo.name}! Me conocen por ser ${temperamentInfo.keywords.join(', ').toLowerCase()}. ¡Descubre tu temperamento!`;
  const shareUrl = window.location.href;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
  const linkedinUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(`Mi Temperamento: ${temperamentInfo.name}`)}&summary=${encodeURIComponent(shareText)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    });
  }, [shareUrl]);

  const downloadImage = useCallback(() => {
    if (cardRef.current === null) {
      return;
    }
    toPng(cardRef.current, { cacheBust: true, backgroundColor: '#1A202C' })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `mi-temperamento-${temperamentInfo.name.toLowerCase()}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('oops, something went wrong!', err);
      });
  }, [temperamentInfo.name]);

  const SocialButton: React.FC<{ href?: string; onClick?: () => void; children: React.ReactNode; label: string; }> = ({ href, onClick, children, label }) => (
    <a href={href} onClick={onClick} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center text-gray-400 hover:text-white transition-colors duration-200 group">
      <div className="p-3 bg-gray-700 rounded-full group-hover:bg-gray-600">
        {children}
      </div>
      <span className="mt-2 text-xs">{label}</span>
    </a>
  );

  return (
    <div className="w-full max-w-lg mx-auto bg-gray-800 rounded-lg shadow-lg p-6 mt-8">
      <h3 className="text-xl font-bold text-center mb-4">Comparte Tu Resultado</h3>
      
      {/* This is the component that will be converted to an image */}
      <div ref={cardRef} className="bg-gray-900 rounded-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0">
            {imageUrl ? (
              <img src={imageUrl} alt={temperamentInfo.name} className="w-full h-full rounded-full object-cover border-4 border-gray-700" />
            ) : (
              <div className="w-full h-full rounded-full bg-gray-700 animate-pulse"></div>
            )}
          </div>
          <div>
            <p className="text-gray-400 text-sm">Soy...</p>
            <h4 className={`text-4xl font-bold ${temperamentInfo.color.replace('bg-', 'text-')}`}>{temperamentInfo.name}</h4>
            <div className="flex flex-wrap gap-2 mt-3">
              {temperamentInfo.keywords.map(kw => (
                <span key={kw} className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">{kw}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
        <SocialButton href={twitterUrl} label="Twitter"><TwitterIcon /></SocialButton>
        <SocialButton href={facebookUrl} label="Facebook"><FacebookIcon /></SocialButton>
        <SocialButton href={linkedinUrl} label="LinkedIn"><LinkedinIcon /></SocialButton>
        <SocialButton href={whatsappUrl} label="WhatsApp"><WhatsappIcon /></SocialButton>
        <SocialButton onClick={copyLink} label={isCopied ? "¡Copiado!" : "Copiar Enlace"}><LinkIcon /></SocialButton>
        <SocialButton onClick={downloadImage} label="Descargar"><DownloadIcon /></SocialButton>
      </div>
    </div>
  );
};

export default SocialShareCard;