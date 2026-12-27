import './Timer.css'

function Timer() {
    return (
        <div className="timer d-inline-flex align-items-center gap-2">

            <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
            >
                <circle
                    cx="18"
                    cy="18"
                    r="15"
                    stroke="#FFC928"
                    strokeWidth="3.5"
                />

                <path
                    d="M18 8 V18 H26"
                    stroke="#FFC928"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>

            <span>30s</span>

        </div>
    );
}

export default Timer;
