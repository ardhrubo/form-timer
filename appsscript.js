/**
 * Google Form Timer Add-on
 * Main entry point - combines all modules
 */

// Load utility functions
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

function getForm() {
  return FormsApp.getActiveForm();
}

function getProperties() {
  return ScriptPropertiesService.getProperties();
}

function updateTimerDisplay(timeText) {
  const form = getForm();
  const desc = form.getDescription() || '';
  
  if (desc.includes('⏱ Time:')) {
    form.setDescription(desc.replace(/⏱ Time: [\d:]+/, '⏱ Time: ' + timeText));
  } else {
    form.setDescription(desc + '\n\n⏱ Time: ' + timeText);
  }
}

function clearTimerDisplay() {
  const form = getForm();
  const desc = form.getDescription() || '';
  form.setDescription(desc.replace(/\s*⏱ Time: [\d:]+/, '').trim());
}

function showAlert(title, message) {
  FormApp.getUi().alert(title, message, FormApp.getUi().ButtonSet.OK);
}

// Main functions
function startTimer() {
  const props = getProperties();
  
  if (!props.timeLimit) {
    showAlert('⚠️ Set Time Limit First', 'Please set a time limit before starting.');
    return;
  }
  
  if (props.isRunning === 'true') {
    showAlert('⚠️ Already Running', 'Timer is already running.');
    return;
  }
  
  props.isRunning = 'true';
  props.startTime = new Date().getTime();
  
  let remaining = parseInt(props.timeLimit) * 60;
  
  const timerId = setInterval(() => {
    const currentProps = getProperties();
    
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
    
    updateTimerDisplay(formatTime(remaining));
    
    const limit = parseInt(currentProps.timeLimit);
    if (remaining <= limit * 0.1 * 60) {
      FormApp.getUi().alert('⚠️ Warning', 'Time running out!', FormApp.getUi().ButtonSet.OK);
    }
  }, 1000);
  
  props.timerId = timerId;
}

function pauseTimer() {
  const props = getProperties();
  
  if (props.isRunning !== 'true') {
    showAlert('⚠️ Not Running', 'Timer is not currently running.');
    return;
  }
  
  clearInterval(props.timerId);
  props.isRunning = 'false';
  showAlert('⏸ Timer Paused', 'You can resume later.');
}

function setTimeLimit() {
  const response = FormApp.getUi().prompt(
    'Set Time Limit',
    'Enter time limit in minutes (1-1440):',
    FormApp.getUi().ButtonSet.OK_CANCEL
  );
  
  if (response.getSelectedButton() !== FormApp.getUi().Button.OK) return;
  
  const minutes = parseInt(response.getResponseText());
  
  if (!minutes || minutes < 1 || minutes > 1440) {
    showAlert('❌ Invalid', 'Enter a number between 1 and 1440 minutes.');
    return;
  }
  
  resetTimer();
  
  const props = getProperties();
  props.timeLimit = minutes;
  props.isRunning = 'false';
  
  updateTimerDisplay(formatTime(minutes * 60));
  showAlert('✅ Set', 'Time limit set to ' + minutes + ' minutes.');
}

function resetTimer() {
  const props = getProperties();
  
  if (props.timerId) {
    clearInterval(props.timerId);
  }
  
  props.timeLimit = null;
  props.startTime = null;
  props.isRunning = 'false';
  props.timerId = null;
  
  clearTimerDisplay();
  
  const form = getForm();
  if (!form.isAcceptingResponses()) {
    form.setAcceptingResponses(true);
  }
  
  showAlert('🔄 Reset', 'Timer has been reset.');
}

function finishTimer() {
  const props = getProperties();
  props.isRunning = 'false';
  
  clearTimerDisplay();
  
  const form = getForm();
  form.setAcceptingResponses(false);
  form.setDescription(form.getDescription() + '\n\n⏰ Form Closed - Time Expired');
  
  FormApp.getUi().alert('⏰ Time Expired', 'Form closed. No more responses accepted.');
}

function viewStatus() {
  const props = getProperties();
  
  let status = '📊 Timer Status\n\n';
  status += '⏱ Time Limit: ' + (props.timeLimit || 'Not set') + ' minutes\n';
  status += '▶️ Status: ' + (props.isRunning === 'true' ? 'Running' : 'Not running');
  
  FormApp.getUi().alert('Timer Status', status, FormApp.getUi().ButtonSet.OK);
}

// Create menu on open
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
