/**
 * Timer Setup Functions
 * Handle setting and resetting timer configuration
 */

/**
 * Set the time limit for the form
 */
function setTimeLimit() {
  const response = FormApp.getUi().prompt(
    'Set Time Limit',
    'Enter time limit in minutes (1-1440):',
    FormApp.getUi().ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() !== FormApp.getUi().Button.OK) return;
  
  const minutes = parseInt(response.getResponseText());
  
  if (!minutes || minutes < Config.MIN_MINUTES || minutes > Config.MAX_MINUTES) {
    showAlert('❌ Invalid Input', 'Please enter a number between 1 and 1440 minutes.');
    return;
  }
  
  resetTimer();
  
  const props = getProperties();
  props[Config.STORAGE.TIME_LIMIT] = minutes.toString();
  props[Config.STORAGE.IS_RUNNING] = 'false';
  
  updateTimerDisplay(formatTime(minutes * 60));
  showAlert('✅ Time Limit Set', 'Timer set to ' + minutes + ' minutes.');
}

/**
 * Reset the timer and clear all settings
 */
function resetTimer() {
  const props = getProperties();
  
  if (props[Config.STORAGE.TIMER_ID]) {
    clearInterval(props[Config.STORAGE.TIMER_ID]);
  }
  
  props[Config.STORAGE.TIME_LIMIT] = null;
  props[Config.STORAGE.START_TIME] = null;
  props[Config.STORAGE.IS_RUNNING] = 'false';
  props[Config.STORAGE.TIMER_ID] = null;
  
  clearTimerDisplay();
  
  const form = getForm();
  if (!form.isAcceptingResponses()) {
    form.setAcceptingResponses(true);
  }
  
  showAlert('🔄 Timer Reset', 'Timer has been reset to default state.');
}

/**
 * Show current timer status
 */
function viewStatus() {
  const props = getProperties();
  
  let status = '📊 Timer Status\n';
  status += '================\n\n';
  status += '⏱ Time Limit: ' + (props[Config.STORAGE.TIME_LIMIT] || 'Not set') + ' minutes\n';
  status += '▶️ Status: ' + (props[Config.STORAGE.IS_RUNNING] === 'true' ? 'Running' : 'Not running');
  
  FormApp.getUi().alert('Timer Status', status, FormApp.getUi().ButtonSet.OK);
}

/**
 * Finish timer - close form and show completion message
 */
function finishTimer() {
  const props = getProperties();
  props[Config.STORAGE.IS_RUNNING] = 'false';
  
  clearTimerDisplay();
  
  const form = getForm();
  form.setAcceptingResponses(false);
  form.setDescription(form.getDescription() + '\n\n⏰ Form Closed - Time Expired');
  
  FormApp.getUi().alert('⏰ Time Expired', 'The form has been closed. No further responses will be accepted.');
}
