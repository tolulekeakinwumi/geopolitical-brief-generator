// MOCK DATA - Demonstrates diverse IR expertise without API dependencies
const mockBriefs = {
    "nigeria": `## EXECUTIVE SUMMARY
Nigeria remains West Africa's economic anchor but faces multifaceted security challenges in the Northwest and Northeast. Current diplomatic strategy prioritizes regional stabilization through ECOWAS frameworks while addressing domestic economic reforms.

## KEY STAKEHOLDERS
- Federal Government: Counter-terrorism operations & debt restructuring
- ECOWAS Commission: Regional security protocol enforcement
- International Monetary Fund: Economic bailout negotiations
- Civil Society Organizations: Governance accountability advocacy

## HISTORICAL CONTEXT
- 2015: Boko Haram insurgency reaches peak territorial control
- 2020: #EndSARS protests expose systemic governance deficits
- 2023: Presidential transition initiates renewed reform agenda
- 2024: ECOWAS sanctions lifted following diplomatic engagement

## RISK ANALYSIS
| Risk Factor | Likelihood | Impact | Mitigation Strategy |
|-------------|------------|--------|---------------------|
| Insurgency spillover | High | Severe | Joint task force deployment |
| Currency devaluation | Medium | High | IMF tranche acceleration |
| Electoral violence | Low | Critical | INEC security reinforcement |

## RECOMMENDED ACTIONS
1. Accelerate border security technology integration with Niger/Chad
2. Formalize debt-for-climate swap agreements with Paris Club
3. Establish independent electoral monitoring commission`,

    "ecowas": `## EXECUTIVE SUMMARY
ECOWAS faces existential credibility crisis following military coups in Mali, Burkina Faso, and Niger. The bloc must balance democratic principles with pragmatic regional stability to prevent permanent fragmentation.

## KEY STAKEHOLDERS
- ECOWAS Commission: Institutional legitimacy preservation
- AES Alliance (Mali/Burkina/Niger): Sovereignty assertion
- African Union: Continental peace architecture alignment
- Western Partners: Sanctions policy recalibration

## HISTORICAL CONTEXT
- 1975: ECOWAS founded via Treaty of Lagos
- 2000: Protocol on Democracy and Good Governance adopted
- 2020-2023: Consecutive unconstitutional changes of government
- 2024: AES nations announce formal withdrawal from ECOWAS

## RISK ANALYSIS
| Risk Factor | Likelihood | Impact | Mitigation Strategy |
|-------------|------------|--------|---------------------|
| Bloc dissolution | Medium | Critical | Bilateral dialogue framework |
| Security vacuum | High | Severe | AU-led peacekeeping mandate |
| Trade disruption | High | High | Alternative corridor development |

## RECOMMENDED ACTIONS
1. Initiate technical-level talks with AES member states
2. Reform intervention protocols to address sovereignty concerns
3. Develop parallel trade agreements to maintain economic integration`,

    "paris agreement": `## EXECUTIVE SUMMARY
The Paris Agreement implementation gap threatens global climate targets as developing nations struggle with adaptation finance. COP28 outcomes signal a transitional phase toward operationalizing loss and damage mechanisms.

## KEY STAKEHOLDERS
- UNFCCC Secretariat: Compliance monitoring & reporting
- G77 + China: Climate justice & finance demands
- Small Island Developing States (SIDS): Existential vulnerability advocacy
- Private Sector: Green investment mobilization

## HISTORICAL CONTEXT
- 2015: Paris Agreement adopted at COP21
- 2016: Agreement enters into force
- 2022: Loss and Damage fund established at COP27
- 2023: Global Stocktake reveals insufficient NDC ambition

## RISK ANALYSIS
| Risk Factor | Likelihood | Impact | Mitigation Strategy |
|-------------|------------|--------|---------------------|
| Finance shortfall | High | Severe | Innovative blended finance |
| NDC ambition gap | High | Critical | Enhanced transparency framework |
| Technology transfer delays | Medium | High | South-South cooperation hubs |

## RECOMMENDED ACTIONS
1. Operationalize Loss and Damage fund with clear access criteria
2. Mandate corporate climate disclosure aligned with TCFD standards
3. Scale up adaptation finance beyond current $100B pledge`,

    "us-china relations": `## EXECUTIVE SUMMARY
US-China strategic competition has evolved from trade disputes to comprehensive technological decoupling. Diplomatic engagement persists through guardrails despite deepening mutual distrust across security and economic domains.

## KEY STAKEHOLDERS
- US State Department: Managed competition framework
- Chinese MFA: Core interests protection & multipolarity advocacy
- Semiconductor Industry: Supply chain resilience planning
- ASEAN Nations: Strategic hedging & non-alignment

## HISTORICAL CONTEXT
- 2018: Trade war initiated with Section 301 tariffs
- 2020: Phase One trade deal signed amid pandemic
- 2022: CHIPS Act accelerates semiconductor decoupling
- 2023: San Francisco Summit establishes communication guardrails

## RISK ANALYSIS
| Risk Factor | Likelihood | Impact | Mitigation Strategy |
|-------------|------------|--------|---------------------|
| Taiwan contingency | Medium | Catastrophic | Crisis communication hotlines |
| Tech export controls | High | High | Diversified supply chains |
| Debt trap diplomacy narratives | Medium | Medium | Transparent BRI renegotiation |

## RECOMMENDED ACTIONS
1. Institutionalize military-to-military communication channels
2. Create multilateral tech standards body excluding neither party
3. Expand people-to-people exchanges to reduce public hostility`
};

// UI INTERACTION LOGIC
document.getElementById('generateBtn').addEventListener('click', () => {
    const topicInput = document.getElementById('topicInput');
    const btn = document.getElementById('generateBtn');
    const resultSec = document.getElementById('resultSection');
    const contentDiv = document.getElementById('briefContent');
    
    const topic = topicInput.value.trim().toLowerCase();
    
    if (!topic) {
        alert('Please enter a country, treaty, or diplomatic event.');
        return;
    }

    // Professional loading state
    btn.disabled = true;
    btn.textContent = 'Analyzing diplomatic context...';
    resultSec.style.display = 'none';

    // Simulate AI processing delay
    setTimeout(() => {
        // Smart fallback logic
        let brief = mockBriefs[topic];
        
        // Keyword matching for flexible input
        if (!brief) {
            if (topic.includes('niger') || topic.includes('abuja')) brief = mockBriefs["nigeria"];
            else if (topic.includes('ecowas') || topic.includes('west africa')) brief = mockBriefs["ecowas"];
            else if (topic.includes('climate') || topic.includes('paris') || topic.includes('cop')) brief = mockBriefs["paris agreement"];
            else if (topic.includes('china') || topic.includes('us') || topic.includes('trade')) brief = mockBriefs["us-china relations"];
            else brief = mockBriefs["nigeria"]; // Default fallback
        }
        
        contentDiv.innerHTML = marked.parse(brief);
        resultSec.style.display = 'block';
        
        // Reset button state
        btn.disabled = false;
        btn.textContent = 'Generate Brief';
        
        // Smooth scroll to results
        resultSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1500);
});

// Quick tag functionality
function setTopic(topic) {
    document.getElementById('topicInput').value = topic;
    document.getElementById('generateBtn').click();
}