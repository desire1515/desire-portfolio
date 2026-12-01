import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { profile, profileImage } from '../data/profile';

function HeroAvatar() {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <div className="hero-avatar">
      <div className="hero-avatar-inner">
        {imageAvailable ? (
          <img
            src={profileImage}
            alt={`Portrait of ${profile.name}`}
            onError={() => setImageAvailable(false)}
          />
        ) : (
          <UserRound className="hero-avatar-icon" role="img" aria-label="Profile photo placeholder" />
        )}
      </div>
    </div>
  );
}

export default HeroAvatar;
