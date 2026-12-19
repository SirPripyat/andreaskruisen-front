import { HighlightPanelHint } from './highlight-panel-hint';
import { HighlightPanelIcon } from './highlight-panel-icon';
import { HighlightPanelKicker } from './highlight-panel-kicker';
import { HighlightPanelMatchup } from './highlight-panel-matchup';
import { HighlightPanelRoot } from './highlight-panel-root';
import { HighlightPanelTeam } from './highlight-panel-team';
import { HighlightPanelTitle } from './highlight-panel-title';

// Painel de destaque (vermelho / neutro / dourado) dos heros: próximo jogo,
// campeão, estados vazios.
export const HighlightPanel = {
  Root: HighlightPanelRoot,
  Kicker: HighlightPanelKicker,
  Title: HighlightPanelTitle,
  Hint: HighlightPanelHint,
  Icon: HighlightPanelIcon,
  Matchup: HighlightPanelMatchup,
  Team: HighlightPanelTeam,
};
