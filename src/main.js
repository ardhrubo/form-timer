/**
 * Google Form Timer Add-on
 * Main entry point - creates menu on form open
 */

// Import utility functions (in order)
function importUtils() {
  // Format time helper
  this.formatTime = function(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  };
  
  // Get form instance
  this.getForm = function() {
    return FormsApp.getActiveForm();
  };
  
  // Get properties
  this.getProperties = function() {
    return ScriptPropertiesService.getProperties();
  };
  
  // Update timer display
  this.updateTimerDisplay = function(timeText) {
    const form = this.getForm();
    const desc = form.getDescription() || '';
    
    if (desc.includes('⏱ Time:')) {
      form.setDescription(desc.replace(/⏱ Time: [\d:]+/, '⏱ Time: ' + timeText));
    } else {
      form.setDescription(desc + '\n\n⏱ Time: ' + timeText);
    }
  };
  
  // Clear timer display
  this.clearTimerDisplay = function() {
    const form = this.getForm();
    const desc = form.getDescription() || '';
    form.setDescription(desc.replace(/\s*⏱ Time: [\d:]+/, '').trim());
  };
  
  // Show alert
  this.showAlert = function(title, message) {
    FormApp.getUi().alert(title, message, FormApp.getUi().ButtonSet.OK);
  };
}

// Create instance of utilities
const Utils = {};
importUtils.call(Utils);

/**
 * Start the timer
 */
function startTimer() {
  const props = Utils.getProperties();
  
  if (!props.timeLimit) {
    Utils.showAlert('⚠️ Set Time Limit First', 'Please set a time limit before starting the timer.');
    return;
  }
  
  if (props.isRunning === 'true') {
    Utils.showAlert('⚠️ Already Running', 'Timer is already running.');
    return;
  }
  
  props.isRunning = 'true';
  props.startTime = new Date().getTime();
  
  let remaining = parseInt(props.timeLimit) * 60;
  
  const timerId = setInterval(() => {
    const currentProps = Utils.getProperties();
    
    if (currentProps.isRunning !== 'true') {
      clearInterval(timerId);
      return;
    }
    
    remaining--;
    
    if (remaining <= 0) {
      clearInterval(timerId);
      finishTimer();
      return;
    }
    
    Utils.updateTimerDisplay(String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0'));
    
    const limit = parseInt(currentProps.timeLimit);
    if (remaining <= limit * 0.1 * 60) {
      FormApp.getUi().alert('⚠️ Warning', 'Time is running out!', FormApp.getUi().ButtonSet.OK);
    }
  }, 1000);
  
  props.timerId = timerId;
}

/**
 * Pause the timer
 */
function pauseTimer() {
  const props = Utils.getProperties();
  
  if (props.isRunning !== 'true') {
    Utils.showAlert('⚠️ Not Running', 'Timer is not currently running.');
    return;
  }
  
  clearInterval(props.timerId);
  props.isRunning = 'false';
  Utils.showAlert('⏸ Paused', 'Timer has been paused.');
}

/**
 * Set time limit
 */
function setTimeLimit() {
  const response = FormApp.getUi().prompt(
    'Set Time Limit',
    'Enter time limit in minutes (1-1440):',
    FormApp.getUi().ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() !== FormApp.getUi().Button.OK) return;
  
  const minutes = parseInt(response.getResponseText());
  
  if (!minutes || minutes < 1 || minutes > 1440) {
    Utils.showAlert('❌ Invalid Input', 'Please enter a number between 1 and 1440 minutes.');
    return;
  }
  
  resetTimer();
  
  const props = Utils.getProperties();
  props.timeLimit = minutes;
  props.isRunning = 'false';
  
  const minsStr = String(minutes).padStart(2, '0');
  Utils.updateTimerDisplay(minsStr + ':00');
  Utils.showAlert('✅ Time Limit Set', 'Timer set to ' + minutes + ' minutes.');
}

/**
 * Reset timer
 */
function resetTimer() {
  const props = Utils.getProperties();
  
  if (props.timerId) {
    clearInterval(props.timerId);
  }
  
  props.timeLimit = null;
  props.startTime = null;
  props.isRunning = 'false';
  props.timerId = null;
  
  Utils.clearTimerDisplay();
  
  const form = Utils.getForm();
  if (!form.isAcceptingResponses()) {
    form.setAcceptingResponses(true);
  }
  
  Utils.showAlert('🔄 Timer Reset', 'Timer has been reset.');
}

/**
 * Finish timer
 */
function finishTimer() {
  const props = Utils.getProperties();
  props.isRunning = 'false';
  
  Utils.clearTimerDisplay();
  
  const form = Utils.getForm();
  form.setAcceptingResponses(false);
  form.setDescription(form.getDescription() + '\n\n⏰ Form Closed - Time Expired');
  
  FormApp.getUi().alert('⏰ Time Expired', 'The form has been closed.', FormApp.getUi().ButtonSet.OK);
}

/**
 * View timer status
 */
function viewStatus() {
  const props = Utils.getProperties();
  
  let status = '📊 Timer Status\n';
  status += '================\n\n';
  status += '⏱ Time Limit: ' + (props.timeLimit || 'Not set') + ' minutes\n';
  status += '▶️ Status: ' + (props.isRunning === 'true' ? 'Running' : 'Not running');
  
  FormApp.getUi().alert('Timer Status', status, FormApp.getUi().ButtonSet.OK);
}

/**
 * Create menu on form open
 */
function onOpen() {
  FormApp.getUi()
    .createMenu('⏱ Timer')
    .addItem('Set Time Limit', 'setTimeLimit')
    .addItem('Start Timer', 'startTimer')
    .addItem('Pause Timer', 'pauseTimer')
    .addItem('Reset Timer', 'resetTimer')
    .addItem('View Status', 'viewStatus')
    .addToUi();
}
