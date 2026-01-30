/**
 * WealthClimb - Finance & Investment Learning Game
 * A professional Snake and Ladders game themed around financial literacy
 */

// ==========================================
// Game Configuration
// ==========================================

const PLAYER_COLORS = ['#FFD700', '#3498DB', '#E74C3C', '#2ECC71'];
const PLAYER_AVATARS = ['&#x1F464;', '&#x1F9D1;', '&#x1F468;', '&#x1F469;'];

// Ladders - Good financial decisions (from -> to)
const LADDERS = {
    4: { to: 25, title: 'Emergency Fund Started!', description: 'You established a 3-month emergency fund.', tip: 'Financial experts recommend having 3-6 months of expenses saved for emergencies.' },
    9: { to: 31, title: 'Early Investing Pays Off!', description: 'Starting to invest in your 20s means more compound growth.', tip: 'Someone who starts investing at 25 can accumulate more than someone who starts at 35, even investing less money!' },
    20: { to: 38, title: 'Diversification Success!', description: 'Your diversified portfolio weathered the market downturn.', tip: 'Diversification across asset classes, sectors, and geographies reduces risk.' },
    28: { to: 56, title: '401(k) Match Maximized!', description: 'You contributed enough to get the full employer match.', tip: 'Not taking the full employer match is like leaving free money on the table.' },
    36: { to: 57, title: 'Automated Savings!', description: 'Setting up automatic transfers built wealth without thinking.', tip: 'Pay yourself first by automating savings before you can spend it.' },
    51: { to: 78, title: 'Tax-Loss Harvesting!', description: 'Smart tax strategy saved thousands on your tax bill.', tip: 'Selling losing investments can offset gains and reduce your tax burden.' },
    62: { to: 81, title: 'Roth Conversion Ladder!', description: 'Strategic Roth conversions set you up for tax-free retirement.', tip: 'Roth accounts grow tax-free and have no required minimum distributions.' },
    71: { to: 91, title: 'Multiple Income Streams!', description: 'Your side investments now generate passive income.', tip: 'Wealthy people typically have 7+ income streams including investments, dividends, and rental income.' }
};

// Snakes - Poor financial decisions (from -> to)
const SNAKES = {
    17: { to: 7, title: 'Credit Card Debt Spiral', description: 'High-interest debt accumulated from overspending.', tip: 'Credit card interest rates average 20%+. Always pay the full balance if possible.' },
    29: { to: 11, title: 'Market Timing Failure', description: 'You tried to time the market and sold at the bottom.', tip: 'Time in the market beats timing the market. Stay invested for the long term.' },
    38: { to: 15, title: 'Lifestyle Inflation', description: 'Your spending increased faster than your income.', tip: 'When you get a raise, save the difference before upgrading your lifestyle.' },
    47: { to: 26, title: 'No Insurance Coverage', description: 'An unexpected medical bill wiped out your savings.', tip: 'Proper insurance protects your wealth from catastrophic events.' },
    54: { to: 34, title: 'Investment Scam', description: 'You fell for a too-good-to-be-true investment scheme.', tip: 'If it sounds too good to be true, it probably is. Research before investing.' },
    64: { to: 42, title: 'Panic Selling', description: 'Fear caused you to sell during a market correction.', tip: 'Market corrections are normal. Historically, markets recover and reach new highs.' },
    79: { to: 58, title: 'Single Stock Concentration', description: 'Putting all eggs in one basket led to major losses.', tip: 'Never invest more than 5-10% of your portfolio in a single stock.' },
    92: { to: 73, title: 'Early Retirement Withdrawal', description: 'Penalties and taxes hit hard for early 401k withdrawal.', tip: 'Early withdrawals typically face 10% penalty plus income taxes.' },
    95: { to: 75, title: 'Overleveraged Investment', description: 'Margin call forced you to sell at a loss.', tip: 'Never invest with money you cannot afford to lose, especially borrowed money.' }
};

// Quiz squares
const QUIZ_SQUARES = [6, 14, 22, 33, 41, 50, 59, 68, 77, 86, 94];

// Bonus squares
const BONUS_SQUARES = [10, 30, 45, 60, 85];

// ==========================================
// Finance Quiz Questions Database
// ==========================================

const QUIZ_QUESTIONS = {
    beginner: [
        {
            category: 'Budgeting',
            question: 'What is the 50/30/20 budgeting rule?',
            options: [
                '50% needs, 30% wants, 20% savings',
                '50% savings, 30% needs, 20% wants',
                '50% wants, 30% savings, 20% needs',
                '50% investments, 30% savings, 20% spending'
            ],
            correct: 0,
            explanation: 'The 50/30/20 rule suggests allocating 50% of income to needs (rent, utilities, groceries), 30% to wants (entertainment, dining out), and 20% to savings and debt repayment.'
        },
        {
            category: 'Banking',
            question: 'What does APY stand for in banking?',
            options: [
                'Annual Payment Yield',
                'Annual Percentage Yield',
                'Account Payment Yearly',
                'Automatic Percentage Yield'
            ],
            correct: 1,
            explanation: 'APY (Annual Percentage Yield) shows the total interest you earn on a deposit account over one year, including compound interest.'
        },
        {
            category: 'Credit',
            question: 'What is considered a good credit score range?',
            options: [
                '300-500',
                '500-650',
                '670-739',
                '800-900'
            ],
            correct: 2,
            explanation: 'Credit scores range from 300-850. A score of 670-739 is considered "Good," 740-799 is "Very Good," and 800+ is "Excellent."'
        },
        {
            category: 'Saving',
            question: 'How much should an emergency fund typically cover?',
            options: [
                '1 month of expenses',
                '3-6 months of expenses',
                '1 year of expenses',
                '2 weeks of expenses'
            ],
            correct: 1,
            explanation: 'Financial experts recommend keeping 3-6 months of living expenses in an easily accessible emergency fund for unexpected costs like job loss or medical emergencies.'
        },
        {
            category: 'Banking',
            question: 'What is the main difference between a checking and savings account?',
            options: [
                'Savings accounts have no fees',
                'Checking allows unlimited transactions, savings may have limits',
                'Checking earns more interest',
                'Savings accounts have debit cards'
            ],
            correct: 1,
            explanation: 'Checking accounts are designed for daily transactions with unlimited access, while savings accounts are for storing money and typically have withdrawal limits but earn higher interest.'
        },
        {
            category: 'Debt',
            question: 'What is the "debt avalanche" method?',
            options: [
                'Paying minimum on all debts equally',
                'Paying off smallest debt first',
                'Paying off highest interest debt first',
                'Consolidating all debt into one loan'
            ],
            correct: 2,
            explanation: 'The debt avalanche method focuses on paying off debts with the highest interest rates first while making minimum payments on others. This minimizes total interest paid.'
        },
        {
            category: 'Taxes',
            question: 'What is a W-2 form?',
            options: [
                'A business tax form',
                'An employee wage and tax statement',
                'A retirement account form',
                'An investment income form'
            ],
            correct: 1,
            explanation: 'A W-2 is the form your employer sends you each year showing your total wages earned and taxes withheld. You need it to file your tax return.'
        },
        {
            category: 'Insurance',
            question: 'What is a deductible in insurance?',
            options: [
                'The monthly premium you pay',
                'The amount you pay before insurance kicks in',
                'The maximum coverage amount',
                'A discount on your premium'
            ],
            correct: 1,
            explanation: 'A deductible is the amount you pay out-of-pocket before your insurance coverage begins. Higher deductibles usually mean lower premiums.'
        }
    ],
    intermediate: [
        {
            category: 'Investing',
            question: 'What is compound interest?',
            options: [
                'Interest calculated only on the principal',
                'Interest on both principal and accumulated interest',
                'A type of savings account',
                'Interest that decreases over time'
            ],
            correct: 1,
            explanation: 'Compound interest is calculated on both the initial principal and the accumulated interest from previous periods. Einstein reportedly called it the "eighth wonder of the world."'
        },
        {
            category: 'Investing',
            question: 'What is an ETF?',
            options: [
                'Emergency Transfer Fund',
                'Extended Term Financing',
                'Exchange-Traded Fund',
                'Equity Trading Formula'
            ],
            correct: 2,
            explanation: 'An ETF (Exchange-Traded Fund) is a basket of securities that trades on an exchange like a stock. ETFs offer diversification, low fees, and tax efficiency.'
        },
        {
            category: 'Retirement',
            question: 'What is the 2024 contribution limit for a 401(k)?',
            options: [
                '$6,500',
                '$15,500',
                '$23,000',
                '$30,500'
            ],
            correct: 2,
            explanation: 'In 2024, you can contribute up to $23,000 to a 401(k). Those 50 and older can contribute an additional $7,500 as a "catch-up" contribution.'
        },
        {
            category: 'Investing',
            question: 'What does P/E ratio measure?',
            options: [
                'Profit to Earnings',
                'Price to Earnings',
                'Performance to Equity',
                'Premium to Exchange'
            ],
            correct: 1,
            explanation: 'The P/E (Price-to-Earnings) ratio measures a company\'s stock price relative to its earnings per share. It helps investors evaluate if a stock is overvalued or undervalued.'
        },
        {
            category: 'Investing',
            question: 'What is dollar-cost averaging?',
            options: [
                'Converting currencies at the best rate',
                'Investing a fixed amount at regular intervals',
                'Buying stocks when prices are lowest',
                'Averaging your investment returns'
            ],
            correct: 1,
            explanation: 'Dollar-cost averaging means investing a fixed amount at regular intervals regardless of market conditions. This reduces the impact of volatility and removes emotion from investing.'
        },
        {
            category: 'Investing',
            question: 'What is a bond\'s yield?',
            options: [
                'The bond\'s face value',
                'The annual return expressed as a percentage',
                'The time until maturity',
                'The bond\'s credit rating'
            ],
            correct: 1,
            explanation: 'A bond\'s yield is the annual return an investor can expect, expressed as a percentage of the bond\'s current price. Yield moves inversely to price.'
        },
        {
            category: 'Retirement',
            question: 'What is the main advantage of a Roth IRA over a Traditional IRA?',
            options: [
                'Higher contribution limits',
                'Tax-free withdrawals in retirement',
                'Employer matching contributions',
                'No income requirements'
            ],
            correct: 1,
            explanation: 'Roth IRA contributions are made with after-tax dollars, but qualified withdrawals in retirement are completely tax-free, including all investment gains.'
        },
        {
            category: 'Risk',
            question: 'What is portfolio diversification?',
            options: [
                'Investing only in stocks',
                'Spreading investments across different assets',
                'Keeping all money in one account',
                'Buying and selling frequently'
            ],
            correct: 1,
            explanation: 'Diversification means spreading investments across different asset classes, sectors, and geographies to reduce risk. It\'s the "don\'t put all eggs in one basket" strategy.'
        },
        {
            category: 'Taxes',
            question: 'What is a capital gain?',
            options: [
                'Money received from a job',
                'Interest earned on savings',
                'Profit from selling an investment',
                'Dividend payments from stocks'
            ],
            correct: 2,
            explanation: 'A capital gain is the profit you make when you sell an investment for more than you paid for it. Long-term gains (held over 1 year) are taxed at lower rates than short-term gains.'
        }
    ],
    expert: [
        {
            category: 'Advanced Investing',
            question: 'What is the Sharpe Ratio?',
            options: [
                'A measure of portfolio liquidity',
                'Risk-adjusted return relative to risk-free rate',
                'The ratio of stocks to bonds',
                'A tax efficiency measure'
            ],
            correct: 1,
            explanation: 'The Sharpe Ratio measures risk-adjusted return by comparing excess return (above risk-free rate) to portfolio volatility. Higher ratios indicate better risk-adjusted performance.'
        },
        {
            category: 'Advanced Investing',
            question: 'What is a covered call strategy?',
            options: [
                'Buying stocks with borrowed money',
                'Owning stock and selling call options against it',
                'Buying put options for protection',
                'Short selling with collateral'
            ],
            correct: 1,
            explanation: 'A covered call involves owning the underlying stock and selling call options against it to generate income. It limits upside potential but provides premium income.'
        },
        {
            category: 'Advanced Investing',
            question: 'What is the 4% rule in retirement planning?',
            options: [
                'Save 4% of income for retirement',
                'Expect 4% annual returns',
                'Withdraw 4% of portfolio annually in retirement',
                'Keep 4% in cash reserves'
            ],
            correct: 2,
            explanation: 'The 4% rule suggests withdrawing 4% of your retirement portfolio in year one, then adjusting for inflation each year. It\'s designed to make savings last 30 years.'
        },
        {
            category: 'Tax Strategy',
            question: 'What is tax-loss harvesting?',
            options: [
                'Maximizing tax deductions',
                'Selling losing investments to offset gains',
                'Deferring taxes to next year',
                'Investing in tax-free bonds'
            ],
            correct: 1,
            explanation: 'Tax-loss harvesting involves selling investments at a loss to offset capital gains and reduce tax liability. You can then reinvest in similar (not identical) securities.'
        },
        {
            category: 'Advanced Investing',
            question: 'What is beta in investing?',
            options: [
                'A stock\'s expected return',
                'A measure of volatility relative to the market',
                'The dividend yield',
                'A type of investment fund'
            ],
            correct: 1,
            explanation: 'Beta measures a stock\'s volatility relative to the market. A beta of 1.5 means the stock is 50% more volatile than the market, while 0.5 means 50% less volatile.'
        },
        {
            category: 'Portfolio Management',
            question: 'What is the efficient frontier?',
            options: [
                'The fastest way to trade stocks',
                'Optimal portfolios offering highest return for given risk',
                'A type of investment strategy',
                'The boundary between bull and bear markets'
            ],
            correct: 1,
            explanation: 'The efficient frontier is a set of optimal portfolios that offer the highest expected return for a defined level of risk, or lowest risk for a given return level.'
        },
        {
            category: 'Fixed Income',
            question: 'What is bond duration?',
            options: [
                'The time until the bond matures',
                'A measure of price sensitivity to interest rate changes',
                'The length of coupon payments',
                'The bond\'s credit rating period'
            ],
            correct: 1,
            explanation: 'Duration measures a bond\'s price sensitivity to interest rate changes. A duration of 5 means the bond\'s price will change about 5% for every 1% change in interest rates.'
        },
        {
            category: 'Alternative Investments',
            question: 'What is a REIT?',
            options: [
                'Real Estate Investment Trust',
                'Retirement Earnings Income Tax',
                'Risk Equity Investment Tool',
                'Registered Exchange-traded Investment Trust'
            ],
            correct: 0,
            explanation: 'A REIT (Real Estate Investment Trust) is a company that owns, operates, or finances income-generating real estate. REITs must pay 90% of taxable income as dividends.'
        },
        {
            category: 'Derivatives',
            question: 'What is the intrinsic value of an in-the-money call option?',
            options: [
                'Strike price minus stock price',
                'Stock price minus strike price',
                'The option premium',
                'The time value'
            ],
            correct: 1,
            explanation: 'For a call option, intrinsic value equals the current stock price minus the strike price (if positive). This is the immediate profit if exercised.'
        }
    ]
};

// ==========================================
// Learning Center Content
// ==========================================

const LEARNING_CONTENT = {
    budgeting: {
        title: 'Budgeting Basics',
        sections: [
            {
                heading: 'The 50/30/20 Rule',
                content: 'A simple framework for managing your money: allocate 50% of after-tax income to needs (housing, utilities, groceries, insurance), 30% to wants (dining out, entertainment, hobbies), and 20% to savings and debt repayment.'
            },
            {
                heading: 'Key Principles',
                list: [
                    'Track every dollar you spend for one month',
                    'Distinguish between needs and wants',
                    'Pay yourself first - save before spending',
                    'Review and adjust your budget monthly',
                    'Use budgeting apps to automate tracking'
                ]
            },
            {
                heading: 'Pro Tip',
                highlight: 'The best budget is one you can actually stick to. Start with your current spending habits and make gradual improvements rather than drastic changes.'
            }
        ]
    },
    investing: {
        title: 'Investing 101',
        sections: [
            {
                heading: 'Asset Classes',
                content: 'The main investment types are: Stocks (ownership in companies), Bonds (loans to companies or governments), and Cash equivalents (savings accounts, CDs). Each has different risk and return characteristics.'
            },
            {
                heading: 'Getting Started',
                list: [
                    'Start with low-cost index funds or ETFs',
                    'Open a brokerage account (many are free)',
                    'Invest regularly through dollar-cost averaging',
                    'Focus on long-term growth, not short-term gains',
                    'Keep investment fees below 0.5% annually'
                ]
            },
            {
                heading: 'Pro Tip',
                highlight: 'You don\'t need to pick individual stocks. A simple portfolio of 2-3 low-cost index funds (US stocks, international stocks, bonds) can outperform most actively managed funds.'
            }
        ]
    },
    compound: {
        title: 'The Power of Compound Interest',
        sections: [
            {
                heading: 'What is Compound Interest?',
                content: 'Compound interest is earning interest on your interest. When you reinvest your earnings, your money grows exponentially over time. Albert Einstein reportedly called it "the eighth wonder of the world."'
            },
            {
                heading: 'The Rule of 72',
                list: [
                    'Divide 72 by your interest rate to find doubling time',
                    'At 7% return, money doubles every ~10 years',
                    'At 10% return, money doubles every ~7 years',
                    '$10,000 at 7% becomes $80,000 in 30 years',
                    'Starting early is more important than investing more later'
                ]
            },
            {
                heading: 'Pro Tip',
                highlight: 'If you invest $500/month starting at age 25 at 7% return, you\'ll have over $1 million by age 65. Start at 35, and you\'ll have only $500,000. Time is your greatest asset!'
            }
        ]
    },
    retirement: {
        title: 'Retirement Planning',
        sections: [
            {
                heading: 'Retirement Account Types',
                content: '401(k) plans are employer-sponsored with potential matching. Traditional IRAs offer tax-deductible contributions. Roth IRAs provide tax-free withdrawals in retirement. Each has different rules and benefits.'
            },
            {
                heading: 'Key Strategies',
                list: [
                    'Always get the full employer 401(k) match - it\'s free money',
                    'Aim to save 15-20% of income for retirement',
                    'Maximize tax-advantaged accounts before taxable investing',
                    'Consider Roth conversions in low-income years',
                    'Rebalance your portfolio as you approach retirement'
                ]
            },
            {
                heading: 'Pro Tip',
                highlight: 'Use the "age in bonds" rule as a starting point: if you\'re 30, consider 30% bonds and 70% stocks. Adjust based on your risk tolerance and timeline.'
            }
        ]
    },
    debt: {
        title: 'Debt Management',
        sections: [
            {
                heading: 'Good Debt vs. Bad Debt',
                content: 'Good debt (mortgages, student loans) can build wealth or increase earning potential at low interest rates. Bad debt (credit cards, payday loans) has high interest rates and finances depreciating assets or consumption.'
            },
            {
                heading: 'Payoff Strategies',
                list: [
                    'Avalanche Method: Pay highest interest first (saves most money)',
                    'Snowball Method: Pay smallest balance first (psychological wins)',
                    'Always pay more than minimums when possible',
                    'Consider balance transfers for high-interest credit cards',
                    'Never take on new debt while paying off existing debt'
                ]
            },
            {
                heading: 'Pro Tip',
                highlight: 'Credit card interest rates often exceed 20%. Paying off credit card debt gives you a guaranteed 20%+ return - better than any investment!'
            }
        ]
    },
    risk: {
        title: 'Risk & Diversification',
        sections: [
            {
                heading: 'Understanding Risk',
                content: 'Investment risk is the possibility of losing money. Different investments have different risk levels. Generally, higher potential returns come with higher risk. Your risk tolerance depends on your age, goals, and emotional comfort.'
            },
            {
                heading: 'Diversification Strategies',
                list: [
                    'Spread across asset classes (stocks, bonds, real estate)',
                    'Diversify within asset classes (different sectors, sizes)',
                    'Include international investments',
                    'Rebalance annually to maintain target allocation',
                    'Don\'t put more than 5-10% in any single stock'
                ]
            },
            {
                heading: 'Pro Tip',
                highlight: 'The only free lunch in investing is diversification. A diversified portfolio can provide similar returns with less volatility than concentrated positions.'
            }
        ]
    }
};

// ==========================================
// Game State
// ==========================================

let gameState = {
    players: [],
    currentPlayerIndex: 0,
    turnCount: 1,
    questionsAnswered: 0,
    questionsCorrect: 0,
    difficulty: 'intermediate',
    isRolling: false,
    isMoving: false,
    soundEnabled: true,
    gameStarted: false
};

// ==========================================
// Initialization
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initPlayerSetup();
    initLeaderboard();
});

function initPreloader() {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
    }, 2000);
}

function initPlayerSetup() {
    const countBtns = document.querySelectorAll('.count-btn');
    const diffBtns = document.querySelectorAll('.diff-btn');
    
    countBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            countBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updatePlayerInputs(parseInt(btn.dataset.count));
        });
    });
    
    diffBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            diffBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            gameState.difficulty = btn.dataset.diff;
        });
    });
    
    updatePlayerInputs(1);
}

function updatePlayerInputs(count) {
    const container = document.getElementById('player-inputs');
    container.innerHTML = '';
    
    for (let i = 0; i < count; i++) {
        const card = document.createElement('div');
        card.className = 'player-input-card';
        card.innerHTML = `
            <h4>
                <span class="player-color" style="background: ${PLAYER_COLORS[i]}"></span>
                Player ${i + 1}
            </h4>
            <input type="text" id="player-name-${i}" placeholder="Enter name" maxlength="15">
            <div class="avatar-selector">
                <button class="avatar-option selected" data-avatar="0">${PLAYER_AVATARS[0]}</button>
                <button class="avatar-option" data-avatar="1">${PLAYER_AVATARS[1]}</button>
                <button class="avatar-option" data-avatar="2">${PLAYER_AVATARS[2]}</button>
                <button class="avatar-option" data-avatar="3">${PLAYER_AVATARS[3]}</button>
            </div>
        `;
        container.appendChild(card);
        
        // Avatar selection
        const avatarBtns = card.querySelectorAll('.avatar-option');
        avatarBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                avatarBtns.forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
            });
        });
    }
}

// ==========================================
// Screen Navigation
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.add('hidden');
    });
    document.getElementById(screenId).classList.remove('hidden');
}

// ==========================================
// Game Initialization
// ==========================================

function startGame() {
    const playerCount = document.querySelector('.count-btn.active').dataset.count;
    gameState.players = [];
    
    for (let i = 0; i < playerCount; i++) {
        const nameInput = document.getElementById(`player-name-${i}`);
        const avatarBtn = document.querySelector(`#player-inputs .player-input-card:nth-child(${i + 1}) .avatar-option.selected`);
        
        gameState.players.push({
            id: i,
            name: nameInput.value || `Player ${i + 1}`,
            avatar: PLAYER_AVATARS[parseInt(avatarBtn?.dataset.avatar || 0)],
            color: PLAYER_COLORS[i],
            position: 0,
            portfolio: 1000,
            questionsCorrect: 0,
            questionsTotal: 0
        });
    }
    
    gameState.currentPlayerIndex = 0;
    gameState.turnCount = 1;
    gameState.questionsAnswered = 0;
    gameState.questionsCorrect = 0;
    gameState.isRolling = false;
    gameState.isMoving = false;
    gameState.gameStarted = true;
    
    showScreen('game-screen');
    renderGameBoard();
    renderPlayersPanel();
    updateGameStats();
    clearActivityFeed();
    addActivity('welcome', '&#x1F3C1;', 'Game started! Roll the dice to begin your journey to Financial Freedom!');
    enableDice();
}

// ==========================================
// Game Board Rendering
// ==========================================

function renderGameBoard() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    
    // Create 100 cells (10x10 grid, snake pattern)
    for (let row = 9; row >= 0; row--) {
        const isEvenRow = row % 2 === 0;
        
        for (let col = 0; col < 10; col++) {
            const actualCol = isEvenRow ? col : 9 - col;
            const cellNumber = row * 10 + actualCol + 1;
            
            const cell = document.createElement('div');
            cell.className = 'board-cell';
            cell.id = `cell-${cellNumber}`;
            cell.dataset.cell = cellNumber;
            
            // Add special cell classes
            if (cellNumber === 1) cell.classList.add('start-cell');
            if (cellNumber === 100) cell.classList.add('finish-cell');
            if (LADDERS[cellNumber]) cell.classList.add('ladder-start');
            if (Object.values(LADDERS).some(l => l.to === cellNumber)) cell.classList.add('ladder-end');
            if (SNAKES[cellNumber]) cell.classList.add('snake-start');
            if (Object.values(SNAKES).some(s => s.to === cellNumber)) cell.classList.add('snake-end');
            if (QUIZ_SQUARES.includes(cellNumber)) cell.classList.add('quiz-cell');
            if (BONUS_SQUARES.includes(cellNumber)) cell.classList.add('bonus-cell');
            
            // Cell content
            let cellIcon = '';
            if (LADDERS[cellNumber]) cellIcon = '&#x2191;';
            else if (SNAKES[cellNumber]) cellIcon = '&#x2193;';
            else if (QUIZ_SQUARES.includes(cellNumber)) cellIcon = '?';
            else if (BONUS_SQUARES.includes(cellNumber)) cellIcon = '$';
            else if (cellNumber === 100) cellIcon = '&#x1F3C6;';
            else if (cellNumber === 1) cellIcon = '&#x1F3C1;';
            
            cell.innerHTML = `
                <span class="cell-number">${cellNumber}</span>
                <span class="cell-icon">${cellIcon}</span>
                <div class="cell-players"></div>
            `;
            
            board.appendChild(cell);
        }
    }
    
    // Place players at start
    updatePlayerPositions();
}

function updatePlayerPositions() {
    // Clear all tokens from cells
    document.querySelectorAll('.cell-players').forEach(container => {
        container.innerHTML = '';
    });
    
    // Group players by position
    const positions = {};
    gameState.players.forEach(player => {
        const pos = player.position || 0;
        if (!positions[pos]) positions[pos] = [];
        positions[pos].push(player);
    });
    
    // Render tokens at each position
    Object.entries(positions).forEach(([pos, players]) => {
        const cellId = pos === '0' ? 'cell-1' : `cell-${pos}`;
        const cell = document.getElementById(cellId);
        if (cell) {
            const container = cell.querySelector('.cell-players');
            players.forEach(player => {
                const token = document.createElement('div');
                token.className = 'cell-token';
                token.style.background = player.color;
                token.innerHTML = player.avatar;
                container.appendChild(token);
            });
        }
    });
}

// ==========================================
// Players Panel
// ==========================================

function renderPlayersPanel() {
    const panel = document.getElementById('players-panel');
    panel.innerHTML = '';
    
    gameState.players.forEach((player, index) => {
        const card = document.createElement('div');
        card.className = `player-card ${index === gameState.currentPlayerIndex ? 'active' : ''}`;
        card.id = `player-card-${player.id}`;
        card.innerHTML = `
            <div class="player-card-header">
                <div class="player-token" style="background: ${player.color}">${player.avatar}</div>
                <span class="player-name">${player.name}</span>
            </div>
            <div class="player-position">Position: ${player.position || 'Start'}</div>
            <div class="player-stats">
                <div class="player-stat">
                    <span class="player-stat-value">$${player.portfolio.toLocaleString()}</span>
                    <span class="player-stat-label">Portfolio</span>
                </div>
                <div class="player-stat">
                    <span class="player-stat-value">${player.questionsCorrect}/${player.questionsTotal}</span>
                    <span class="player-stat-label">Quiz</span>
                </div>
            </div>
        `;
        panel.appendChild(card);
    });
}

function updatePlayerCard(player) {
    const card = document.getElementById(`player-card-${player.id}`);
    if (card) {
        card.querySelector('.player-position').textContent = `Position: ${player.position || 'Start'}`;
        card.querySelector('.player-stats .player-stat:first-child .player-stat-value').textContent = `$${player.portfolio.toLocaleString()}`;
        card.querySelector('.player-stats .player-stat:last-child .player-stat-value').textContent = `${player.questionsCorrect}/${player.questionsTotal}`;
    }
}

function highlightCurrentPlayer() {
    document.querySelectorAll('.player-card').forEach(card => card.classList.remove('active'));
    document.getElementById(`player-card-${gameState.players[gameState.currentPlayerIndex].id}`)?.classList.add('active');
}

// ==========================================
// Game Stats
// ==========================================

function updateGameStats() {
    document.getElementById('turn-counter').textContent = gameState.turnCount;
    document.getElementById('questions-answered').textContent = gameState.questionsAnswered;
}

// ==========================================
// Activity Feed
// ==========================================

function clearActivityFeed() {
    const feed = document.getElementById('activity-feed');
    feed.innerHTML = '';
}

function addActivity(type, icon, text) {
    const feed = document.getElementById('activity-feed');
    const item = document.createElement('div');
    item.className = `activity-item ${type}`;
    item.innerHTML = `
        <span class="activity-icon">${icon}</span>
        <span class="activity-text">${text}</span>
    `;
    feed.insertBefore(item, feed.firstChild);
    
    // Keep only last 20 items
    while (feed.children.length > 20) {
        feed.removeChild(feed.lastChild);
    }
}

// ==========================================
// Dice Logic
// ==========================================

function enableDice() {
    const dice = document.getElementById('dice');
    dice.classList.remove('disabled');
    document.getElementById('dice-instruction').textContent = `${gameState.players[gameState.currentPlayerIndex].name}'s turn - Click to Roll!`;
}

function disableDice() {
    const dice = document.getElementById('dice');
    dice.classList.add('disabled');
}

function rollDice() {
    if (gameState.isRolling || gameState.isMoving) return;
    
    const dice = document.getElementById('dice');
    if (dice.classList.contains('disabled')) return;
    
    gameState.isRolling = true;
    disableDice();
    
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    
    // Rolling animation
    dice.classList.add('rolling');
    playSound('roll');
    
    // Animate dice face during roll
    let rollCount = 0;
    const rollInterval = setInterval(() => {
        updateDiceFace(Math.floor(Math.random() * 6) + 1);
        rollCount++;
    }, 100);
    
    setTimeout(() => {
        clearInterval(rollInterval);
        dice.classList.remove('rolling');
        
        const result = Math.floor(Math.random() * 6) + 1;
        updateDiceFace(result);
        
        // Show result
        document.getElementById('roll-result').classList.remove('hidden');
        document.getElementById('roll-number').textContent = result;
        
        addActivity('roll', '&#x1F3B2;', `${currentPlayer.name} rolled a ${result}!`);
        
        gameState.isRolling = false;
        
        // Move player
        setTimeout(() => {
            movePlayer(currentPlayer, result);
        }, 500);
    }, 600);
}

function updateDiceFace(value) {
    const face = document.getElementById('dice-face');
    // Dice dot patterns for 1-6
    const patterns = {
        1: [false, false, false, false, true, false, false, false, false],
        2: [true, false, false, false, false, false, false, false, true],
        3: [true, false, false, false, true, false, false, false, true],
        4: [true, false, true, false, false, false, true, false, true],
        5: [true, false, true, false, true, false, true, false, true],
        6: [true, false, true, true, false, true, true, false, true]
    };
    
    const pattern = patterns[value];
    face.innerHTML = pattern.map(visible => 
        `<span class="dot ${visible ? 'visible' : ''}"></span>`
    ).join('');
}

// ==========================================
// Player Movement
// ==========================================

async function movePlayer(player, steps) {
    gameState.isMoving = true;
    
    const startPos = player.position;
    let targetPos = startPos + steps;
    
    // Can't go beyond 100
    if (targetPos > 100) {
        // Bounce back
        const overflow = targetPos - 100;
        targetPos = 100 - overflow;
        addActivity('info', '&#x1F6AB;', `Overshot! Bouncing back to ${targetPos}`);
    }
    
    // Animate movement step by step
    for (let i = startPos + 1; i <= Math.min(startPos + steps, 100); i++) {
        player.position = i > 100 ? 200 - i : i;
        updatePlayerPositions();
        await sleep(200);
    }
    
    // Handle bounce back
    if (startPos + steps > 100) {
        for (let i = 100 - 1; i >= targetPos; i--) {
            player.position = i;
            updatePlayerPositions();
            await sleep(200);
        }
    }
    
    player.position = targetPos;
    updatePlayerPositions();
    updatePlayerCard(player);
    
    // Check for win
    if (player.position === 100) {
        gameState.isMoving = false;
        handleWin(player);
        return;
    }
    
    // Check for special squares
    await checkSpecialSquare(player);
}

async function checkSpecialSquare(player) {
    const position = player.position;
    
    // Check for ladder
    if (LADDERS[position]) {
        await handleLadder(player, LADDERS[position]);
        return;
    }
    
    // Check for snake
    if (SNAKES[position]) {
        await handleSnake(player, SNAKES[position]);
        return;
    }
    
    // Check for quiz square
    if (QUIZ_SQUARES.includes(position)) {
        await handleQuiz(player);
        return;
    }
    
    // Check for bonus square
    if (BONUS_SQUARES.includes(position)) {
        handleBonus(player);
    }
    
    // End turn
    endTurn();
}

// ==========================================
// Special Square Handlers
// ==========================================

async function handleLadder(player, ladder) {
    playSound('ladder');
    
    // Show event modal
    showEventModal('ladder', ladder.title, ladder.description, player.position, ladder.to, ladder.tip);
    
    // Wait for modal close
    await waitForModalClose('event-modal');
    
    // Move player up
    const startPos = player.position;
    addActivity('ladder', '&#x1F4C8;', `${player.name} climbed from ${startPos} to ${ladder.to}! ${ladder.title}`);
    
    player.position = ladder.to;
    player.portfolio += 200;
    updatePlayerPositions();
    updatePlayerCard(player);
    
    // Check for win
    if (player.position === 100) {
        handleWin(player);
        return;
    }
    
    endTurn();
}

async function handleSnake(player, snake) {
    playSound('snake');
    
    // Show event modal
    showEventModal('snake', snake.title, snake.description, player.position, snake.to, snake.tip);
    
    // Wait for modal close
    await waitForModalClose('event-modal');
    
    // Move player down
    const startPos = player.position;
    addActivity('snake', '&#x1F40D;', `${player.name} slid from ${startPos} to ${snake.to}! ${snake.title}`);
    
    player.position = snake.to;
    player.portfolio = Math.max(0, player.portfolio - 100);
    updatePlayerPositions();
    updatePlayerCard(player);
    
    endTurn();
}

function handleBonus(player) {
    playSound('bonus');
    const bonus = Math.floor(Math.random() * 300) + 100;
    player.portfolio += bonus;
    addActivity('bonus', '&#x1F4B0;', `${player.name} earned a $${bonus} dividend bonus!`);
    updatePlayerCard(player);
}

// ==========================================
// Quiz System
// ==========================================

let currentQuiz = null;
let quizTimer = null;
let quizTimeLeft = 30;

async function handleQuiz(player) {
    gameState.questionsAnswered++;
    player.questionsTotal++;
    updateGameStats();
    
    // Get random question based on difficulty
    const questions = QUIZ_QUESTIONS[gameState.difficulty];
    currentQuiz = {
        ...questions[Math.floor(Math.random() * questions.length)],
        player: player
    };
    
    showQuizModal(currentQuiz);
    
    // Wait for quiz completion
    await waitForModalClose('quiz-modal');
}

function showQuizModal(quiz) {
    const modal = document.getElementById('quiz-modal');
    document.getElementById('quiz-category').textContent = quiz.category;
    document.getElementById('quiz-question').textContent = quiz.question;
    document.getElementById('quiz-hint').querySelector('.hint-text').textContent = 
        'Think carefully before answering...';
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    quiz.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.addEventListener('click', () => selectQuizAnswer(index));
        optionsContainer.appendChild(btn);
    });
    
    // Start timer
    quizTimeLeft = 30;
    updateTimerDisplay();
    quizTimer = setInterval(() => {
        quizTimeLeft--;
        updateTimerDisplay();
        if (quizTimeLeft <= 0) {
            clearInterval(quizTimer);
            handleQuizTimeout();
        }
    }, 1000);
    
    modal.classList.remove('hidden');
    playSound('quiz');
}

function updateTimerDisplay() {
    document.getElementById('timer-text').textContent = quizTimeLeft;
    const progress = document.getElementById('timer-progress');
    const dashoffset = 100 - (quizTimeLeft / 30) * 100;
    progress.style.strokeDashoffset = dashoffset;
    
    // Change color when low
    if (quizTimeLeft <= 10) {
        progress.style.stroke = '#E74C3C';
    } else {
        progress.style.stroke = '#FFD700';
    }
}

function selectQuizAnswer(selectedIndex) {
    clearInterval(quizTimer);
    
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.style.pointerEvents = 'none');
    
    const isCorrect = selectedIndex === currentQuiz.correct;
    
    // Show correct/incorrect
    options[selectedIndex].classList.add(isCorrect ? 'correct' : 'incorrect');
    if (!isCorrect) {
        options[currentQuiz.correct].classList.add('correct');
    }
    
    setTimeout(() => {
        document.getElementById('quiz-modal').classList.add('hidden');
        showQuizResult(isCorrect);
    }, 1000);
}

function handleQuizTimeout() {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.style.pointerEvents = 'none');
    options[currentQuiz.correct].classList.add('correct');
    
    setTimeout(() => {
        document.getElementById('quiz-modal').classList.add('hidden');
        showQuizResult(false, true);
    }, 1000);
}

function showQuizResult(isCorrect, isTimeout = false) {
    const modal = document.getElementById('result-modal');
    const player = currentQuiz.player;
    
    if (isCorrect) {
        playSound('correct');
        gameState.questionsCorrect++;
        player.questionsCorrect++;
        player.portfolio += 500;
        
        document.getElementById('result-icon').textContent = '&#x2705;';
        document.getElementById('result-title').textContent = 'Correct!';
        document.getElementById('result-message').textContent = 'Excellent financial knowledge!';
        document.getElementById('result-reward').innerHTML = `
            <span class="reward-icon">&#x1F4B0;</span>
            <span class="reward-text">+$500 to your portfolio!</span>
        `;
        document.getElementById('result-reward').style.display = 'flex';
        
        addActivity('quiz', '&#x2705;', `${player.name} answered correctly! +$500`);
    } else {
        playSound('wrong');
        
        document.getElementById('result-icon').textContent = isTimeout ? '&#x23F0;' : '&#x274C;';
        document.getElementById('result-title').textContent = isTimeout ? 'Time\'s Up!' : 'Incorrect';
        document.getElementById('result-message').textContent = isTimeout ? 
            'You ran out of time!' : 'That wasn\'t quite right.';
        document.getElementById('result-reward').style.display = 'none';
        
        addActivity('quiz', '&#x274C;', `${player.name} answered incorrectly.`);
    }
    
    document.getElementById('result-explanation').innerHTML = `
        <strong>Explanation:</strong><br>${currentQuiz.explanation}
    `;
    
    updatePlayerCard(player);
    modal.classList.remove('hidden');
}

function closeResultModal() {
    document.getElementById('result-modal').classList.add('hidden');
    currentQuiz = null;
    endTurn();
}

// ==========================================
// Event Modal
// ==========================================

function showEventModal(type, title, description, fromPos, toPos, tip) {
    const modal = document.getElementById('event-modal');
    const content = modal.querySelector('.event-content');
    
    content.className = `modal-content event-content ${type}`;
    
    document.getElementById('event-icon').innerHTML = type === 'ladder' ? '&#x1F4C8;' : '&#x1F40D;';
    document.getElementById('event-title').textContent = title;
    document.getElementById('event-description').textContent = description;
    
    const movement = document.getElementById('event-movement');
    movement.innerHTML = `
        <span class="from-pos">From: ${fromPos}</span>
        <span class="arrow">${type === 'ladder' ? '&#x2191;' : '&#x2193;'}</span>
        <span class="to-pos">To: ${toPos}</span>
    `;
    
    document.getElementById('event-tip').querySelector('.tip-text').textContent = tip;
    
    modal.classList.remove('hidden');
}

function closeEventModal() {
    document.getElementById('event-modal').classList.add('hidden');
}

// ==========================================
// Win Handler
// ==========================================

function handleWin(player) {
    playSound('win');
    
    const modal = document.getElementById('win-modal');
    document.getElementById('winner-name').textContent = player.name;
    document.getElementById('final-portfolio').textContent = `$${player.portfolio.toLocaleString()}`;
    document.getElementById('final-correct').textContent = `${player.questionsCorrect}/${player.questionsTotal}`;
    document.getElementById('final-turns').textContent = gameState.turnCount;
    
    // Save to leaderboard
    saveToLeaderboard(player);
    
    modal.classList.remove('hidden');
    gameState.gameStarted = false;
}

function closeWinModal() {
    document.getElementById('win-modal').classList.add('hidden');
}

function playAgain() {
    closeWinModal();
    showScreen('player-setup');
}

// ==========================================
// Turn Management
// ==========================================

function endTurn() {
    gameState.isMoving = false;
    
    // Next player
    gameState.currentPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
    
    // Increment turn counter when all players have gone
    if (gameState.currentPlayerIndex === 0) {
        gameState.turnCount++;
        updateGameStats();
    }
    
    highlightCurrentPlayer();
    enableDice();
    document.getElementById('roll-result').classList.add('hidden');
}

// ==========================================
// Leaderboard
// ==========================================

function initLeaderboard() {
    loadLeaderboard();
}

function loadLeaderboard() {
    const leaderboard = JSON.parse(localStorage.getItem('wealthclimb-leaderboard') || '[]');
    const tbody = document.getElementById('leaderboard-body');
    const emptyMsg = document.getElementById('empty-leaderboard');
    
    if (leaderboard.length === 0) {
        tbody.innerHTML = '';
        emptyMsg.style.display = 'block';
        return;
    }
    
    emptyMsg.style.display = 'none';
    tbody.innerHTML = '';
    
    leaderboard.slice(0, 10).forEach((entry, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="rank-${index + 1}">${index + 1}</td>
            <td>${entry.name}</td>
            <td>$${entry.portfolio.toLocaleString()}</td>
            <td>${entry.questionsCorrect}/${entry.questionsTotal}</td>
            <td>${entry.gamesWon || 1}</td>
        `;
        tbody.appendChild(row);
    });
}

function saveToLeaderboard(player) {
    let leaderboard = JSON.parse(localStorage.getItem('wealthclimb-leaderboard') || '[]');
    
    // Check if player already exists
    const existingIndex = leaderboard.findIndex(e => e.name === player.name);
    
    if (existingIndex >= 0) {
        // Update existing entry
        leaderboard[existingIndex].portfolio = Math.max(leaderboard[existingIndex].portfolio, player.portfolio);
        leaderboard[existingIndex].gamesWon = (leaderboard[existingIndex].gamesWon || 1) + 1;
        leaderboard[existingIndex].questionsCorrect += player.questionsCorrect;
        leaderboard[existingIndex].questionsTotal += player.questionsTotal;
    } else {
        // Add new entry
        leaderboard.push({
            name: player.name,
            portfolio: player.portfolio,
            questionsCorrect: player.questionsCorrect,
            questionsTotal: player.questionsTotal,
            gamesWon: 1,
            date: new Date().toISOString()
        });
    }
    
    // Sort by portfolio value
    leaderboard.sort((a, b) => b.portfolio - a.portfolio);
    
    // Keep top 50
    leaderboard = leaderboard.slice(0, 50);
    
    localStorage.setItem('wealthclimb-leaderboard', JSON.stringify(leaderboard));
}

// ==========================================
// Learning Center
// ==========================================

function showTopic(topicId) {
    const topic = LEARNING_CONTENT[topicId];
    if (!topic) return;
    
    const modal = document.getElementById('topic-modal');
    const content = document.getElementById('topic-content');
    
    let html = `<h2>${topic.title}</h2>`;
    
    topic.sections.forEach(section => {
        if (section.heading) {
            html += `<h3>${section.heading}</h3>`;
        }
        if (section.content) {
            html += `<p>${section.content}</p>`;
        }
        if (section.list) {
            html += '<ul>';
            section.list.forEach(item => {
                html += `<li>${item}</li>`;
            });
            html += '</ul>';
        }
        if (section.highlight) {
            html += `<div class="topic-highlight">${section.highlight}</div>`;
        }
    });
    
    content.innerHTML = html;
    modal.classList.remove('hidden');
}

function closeTopicModal() {
    document.getElementById('topic-modal').classList.add('hidden');
}

// ==========================================
// Game Controls
// ==========================================

function resetGame() {
    if (confirm('Are you sure you want to reset the game?')) {
        showScreen('main-menu');
    }
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    const btn = document.getElementById('sound-btn');
    btn.querySelector('.btn-icon').innerHTML = gameState.soundEnabled ? '&#x1F50A;' : '&#x1F507;';
}

// ==========================================
// Sound Effects
// ==========================================

function playSound(type) {
    if (!gameState.soundEnabled) return;
    
    // Create audio context for sound effects
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch (type) {
            case 'roll':
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'ladder':
                oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.4);
                break;
                
            case 'snake':
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.4);
                break;
                
            case 'correct':
                oscillator.frequency.setValueAtTime(523, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(659, audioContext.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(784, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.4);
                break;
                
            case 'wrong':
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.15);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
                
            case 'bonus':
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'quiz':
                oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(550, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'win':
                // Winning fanfare
                const notes = [523, 659, 784, 1047];
                notes.forEach((freq, i) => {
                    const osc = audioContext.createOscillator();
                    const gain = audioContext.createGain();
                    osc.connect(gain);
                    gain.connect(audioContext.destination);
                    osc.frequency.setValueAtTime(freq, audioContext.currentTime + i * 0.15);
                    gain.gain.setValueAtTime(0.2, audioContext.currentTime + i * 0.15);
                    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.15 + 0.3);
                    osc.start(audioContext.currentTime + i * 0.15);
                    osc.stop(audioContext.currentTime + i * 0.15 + 0.3);
                });
                return; // Don't start the main oscillator
        }
    } catch (e) {
        // Audio not supported
        console.log('Audio not supported');
    }
}

// ==========================================
// Utility Functions
// ==========================================

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function waitForModalClose(modalId) {
    return new Promise(resolve => {
        const checkInterval = setInterval(() => {
            const modal = document.getElementById(modalId);
            if (modal.classList.contains('hidden')) {
                clearInterval(checkInterval);
                resolve();
            }
        }, 100);
    });
}

// ==========================================
// Keyboard Controls
// ==========================================

document.addEventListener('keydown', (e) => {
    if (!gameState.gameStarted) return;
    
    if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        rollDice();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', (e) => {
    if (e.code === 'Escape') {
        document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
            // Don't close quiz modal with escape (must answer or timeout)
            if (modal.id !== 'quiz-modal') {
                modal.classList.add('hidden');
            }
        });
    }
});

// Close modals when clicking outside
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal && modal.id !== 'quiz-modal') {
            modal.classList.add('hidden');
        }
    });
});
