import './SoundButton.css'

function SoundButton() {
    return (
        <button
            className="sound-button"
            type="button"
            aria-label="Activar sonido"
        >
            <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
            >
                {/* Altavoz */}
                <path
                    d="M4 9H8L13 5V19L8 15H4V9Z"
                    fill="white"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />

                {/* Símbolo de silencio */}
                <path
                    d="M17 9L22 15M22 9L17 15"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </svg>
        </button>
    );
}

export default SoundButton;
