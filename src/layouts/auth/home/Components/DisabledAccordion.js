import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function DisabledAccordion() {
  return (
    <div className='accordination'>
      <Accordion>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel1-content"
          id="panel1-header"
        >
          <Typography>How do I create a new tournament in the app?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          To create a new tournament, navigate to the "Create Tournament" section in the app, fill in the required details such as tournament name, date, venue, and entry fee, and then submit the form to create the tournament.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <div className='supportAccordination'></div> 

      <Accordion >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>How can I view live scores of ongoing matches?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          You can view live scores of ongoing matches by selecting the "Live Scores" tab in the app's main menu. From there, you'll see a list of all ongoing matches, and you can click on a specific match to view its live score updates in real-time.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <div className='supportAccordination'></div> 

      <Accordion >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel2-content"
          id="panel2-header"
        >
          <Typography>How are winnings calculated in the app?</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
          Winnings are calculated based on various factors such as the performance of the players selected by users in their fantasy teams, the type of tournament (e.g., entry fee, prize pool), and any bonuses or multipliers earned during the matches. Winnings are distributed to users' accounts accordingly after the conclusion of each tournament.
          </Typography>
        </AccordionDetails>
      </Accordion>


    </div>
  );
}