import React from 'react';

interface ReindeerSvgProps {
  offsetXUnits?: number;
  offsetYUnits?: number;
  showTargetRing?: boolean;
  showFixedNose?: boolean;
}

export const ReindeerSvg: React.FC<ReindeerSvgProps> = ({
  offsetXUnits = 0,
  offsetYUnits = 0,
  showTargetRing = true,
  showFixedNose = false,
}) => {
  return (
    <g
      transform={`translate(${offsetXUnits}, ${offsetYUnits})`}
      aria-label="Ilustração de uma rena de Natal"
    >
      {/* Subtle paper-cut drop shadow behind the reindeer head */}
      <g opacity="0.1" transform="translate(5, 8)">
        <path
          d="M 164 352 C 122 374 128 468 250 474 C 372 468 378 374 336 352 C 334 294 298 256 250 256 C 202 256 166 294 164 352 Z"
          fill="#241D15"
        />
      </g>

      {/* Left Antler (rounded 4-prong silhouette) */}
      <path
        d="M 196 274 C 185 246 160 226 130 224 C 102 222 92 192 98 172 C 102 158 118 160 119 175 C 120 190 128 200 140 198 C 130 182 126 154 134 138 C 142 122 162 128 159 148 C 156 164 152 178 158 186 C 170 176 177 156 183 144 C 190 130 208 136 202 156 C 196 174 184 190 180 204 C 194 214 204 208 208 192 C 211 178 228 180 225 198 C 222 214 204 226 203 242 C 203 252 208 260 214 268 Z"
        fill="#723912"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Right Antler (symmetrical rounded 4-prong silhouette) */}
      <path
        d="M 304 274 C 315 246 340 226 370 224 C 398 222 408 192 402 172 C 398 158 382 160 381 175 C 380 190 372 200 360 198 C 370 182 374 154 366 138 C 358 122 338 128 341 148 C 344 164 348 178 342 186 C 330 176 323 156 317 144 C 310 130 292 136 298 156 C 304 174 316 190 320 204 C 306 214 296 208 292 192 C 289 178 272 180 275 198 C 278 214 296 226 297 242 C 297 252 292 260 286 268 Z"
        fill="#723912"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Left Ear */}
      <path
        d="M 192 276 C 166 250 124 248 106 256 C 108 292 130 320 176 314 Z"
        fill="#B86F33"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M 176 286 C 158 266 132 264 118 268 C 122 290 140 305 170 302 Z"
        fill="#FBEBD4"
        stroke="#16110D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Left ear base fold */}
      <path
        d="M 164 294 Q 178 298 186 294"
        fill="none"
        stroke="#16110D"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Right Ear */}
      <path
        d="M 308 276 C 334 250 376 248 394 256 C 392 292 370 320 324 314 Z"
        fill="#B86F33"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M 324 286 C 342 266 368 264 382 268 C 378 290 360 305 330 302 Z"
        fill="#FBEBD4"
        stroke="#16110D"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Right ear base fold */}
      <path
        d="M 336 294 Q 322 298 314 294"
        fill="none"
        stroke="#16110D"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Main Head Base (upper caramel brown + chubby rounded cheeks) */}
      <path
        d="M 228 262 C 188 268 166 306 164 352 C 138 368 134 402 152 432 C 174 464 214 474 250 474 C 286 474 326 464 348 432 C 366 402 362 368 336 352 C 334 306 312 268 272 262 C 276 254 282 250 288 248 C 274 244 265 248 258 255 C 261 244 266 238 272 234 C 258 234 248 242 244 254 C 238 244 228 242 218 246 C 224 250 227 256 228 262 Z"
        fill="#B86F33"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Creamy Off-White Lower Muzzle & Chubby Cheeks */}
      <path
        d="M 164 364 C 144 378 142 406 158 430 C 178 460 216 468 250 468 C 284 468 322 460 342 430 C 358 406 356 378 336 364 C 318 358 296 366 278 358 C 266 352 258 346 250 346 C 242 346 234 352 222 358 C 204 366 182 358 164 364 Z"
        fill="#FBEBD4"
      />
      {/* Re-stroke outer head border cleanly over muzzle edge */}
      <path
        d="M 228 262 C 188 268 166 306 164 352 C 138 368 134 402 152 432 C 174 464 214 474 250 474 C 286 474 326 464 348 432 C 366 402 362 368 336 352 C 334 306 312 268 272 262"
        fill="none"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {/* Expressive Eyebrows */}
      <path
        d="M 192 296 Q 210 284 228 296"
        fill="none"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M 272 296 Q 290 284 308 296"
        fill="none"
        stroke="#16110D"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Big Joyful Eyes */}
      <g>
        <ellipse
          cx="214"
          cy="332"
          rx="18"
          ry="25"
          fill="#FFFFFF"
          stroke="#16110D"
          strokeWidth="5"
        />
        <ellipse cx="218" cy="336" rx="11.5" ry="15.5" fill="#16110D" />
        <circle cx="212" cy="328" r="4.5" fill="#FFFFFF" />

        <ellipse
          cx="286"
          cy="332"
          rx="18"
          ry="25"
          fill="#FFFFFF"
          stroke="#16110D"
          strokeWidth="5"
        />
        <ellipse cx="282" cy="336" rx="11.5" ry="15.5" fill="#16110D" />
        <circle cx="276" cy="328" r="4.5" fill="#FFFFFF" />
      </g>

      {/* Cheerful Wide Smile with Vertical Nose Line & Cheek Creases */}
      <g>
        <line
          x1="250"
          y1="406"
          x2="250"
          y2="444"
          stroke="#16110D"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M 206 420 Q 250 462 294 420"
          fill="none"
          stroke="#16110D"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path
          d="M 199 422 Q 206 418 212 414"
          fill="none"
          stroke="#16110D"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M 301 422 Q 294 418 288 414"
          fill="none"
          stroke="#16110D"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </g>

      {/* Target snout mark at exact (250, 390) */}
      {showTargetRing && (
        <g>
          <ellipse
            cx="250"
            cy="390"
            rx="31"
            ry="23"
            fill="#FFFFFF"
            fillOpacity="0.65"
            stroke="#C81E1E"
            strokeWidth="3.5"
            strokeDasharray="7 5"
          />
          <line
            x1="238"
            y1="390"
            x2="262"
            y2="390"
            stroke="#C81E1E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <line
            x1="250"
            y1="378"
            x2="250"
            y2="402"
            stroke="#C81E1E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Glossy Red Nose for start screen preview */}
      {showFixedNose && (
        <g>
          <ellipse
            cx="250"
            cy="390"
            rx="32"
            ry="24"
            fill="#E01111"
            stroke="#16110D"
            strokeWidth="5.5"
          />
          <path
            d="M 230 383 Q 238 374 250 375"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.88"
          />
        </g>
      )}
    </g>
  );
};

interface TapeCornerProps {
  className?: string;
}

export const TapeCorner: React.FC<TapeCornerProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 96 34"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M 4 2 L 92 4 L 89 11 L 94 17 L 88 24 L 93 31 L 5 29 L 9 22 L 3 16 L 8 9 Z"
      fill="#EADFB4"
      fillOpacity="0.82"
      stroke="#CFC08D"
      strokeWidth="1.2"
    />
    <line
      x1="14"
      y1="9"
      x2="82"
      y2="11"
      stroke="#FFFFFF"
      strokeOpacity="0.4"
      strokeWidth="2"
    />
  </svg>
);
