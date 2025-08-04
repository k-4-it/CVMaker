import { useEffect, useState } from 'react';
import { FileText, Sparkles, Star, Zap } from 'lucide-react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  icon: typeof FileText;
  color: string;
}

export function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  const icons = [FileText, Sparkles, Star, Zap];
  const colors = ['text-blue-400', 'text-indigo-400', 'text-purple-400', 'text-pink-400'];

  useEffect(() => {
    const generateElements = () => {
      const newElements: FloatingElement[] = [];
      for (let i = 0; i < 15; i++) {
        newElements.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 20 + 15,
          opacity: Math.random() * 0.3 + 0.1,
          speed: Math.random() * 20 + 10,
          icon: icons[Math.floor(Math.random() * icons.length)],
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      setElements(newElements);
    };

    generateElements();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {elements.map((element) => {
        const IconComponent = element.icon;
        return (
          <div
            key={element.id}
            className="absolute animate-float"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animationDuration: `${element.speed}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          >
            <IconComponent 
              size={element.size}
              className={`${element.color}`}
              style={{ opacity: element.opacity }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default FloatingElements;