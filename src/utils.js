/**
 * Timer Utility Functions
 * Helper functions for time formatting and display
 */

/**
 * Format seconds to MM:SS string
 * @param {number} seconds - Number of seconds
 * @returns {string} Formatted time string
 */
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

/**
 * Get current form instance
 * @returns {GoogleAppsScript.Forms.Form} The active form
 */
function getForm() {
  return FormsApp.getActiveForm();
}

/**
 * Get properties service
 * @returns {PropertiesService} Script properties
 */
function getProperties() {
  return ScriptPropertiesService.getProperties();
}

/**
 * Check if form is currently accepting responses
 * @returns {boolean} True if accepting responses
 */
function isFormOpen() {
  return getForm().isAcceptingResponses();
}

/**
 * Update form description with timer display
 * @param {string} timeText - Time to display
 */
function updateTimerDisplay(timeText) {
  const form = getForm();
  const desc = form.getDescription() || '';
  
  if (desc.includes('⏱ Time:')) {
    form.setDescription(desc.replace(/⏱ Time: [\d:]+/, '⏱ Time: ' + timeText));
  } else {
    form.setDescription(desc + '\n\n⏱ Time: ' + timeText);
  }
}

/**
 * Clear timer from form description
 */
function clearTimerDisplay() {
  const form = getForm();
  const desc = form.getDescription() || '';
  form.setDescription(desc.replace(/\s*⏱ Time: [\d:]+/, '').trim());
}

/**
 * Show alert message to user
 * @param {string} title - Alert title
 * @param {string} message - Alert message
 */
function showAlert(title, message) {
  FormApp.getUi().alert(title, message, FormApp.getUi().ButtonSet.OK);
}

/**
 * Show confirmation dialog
 * @param {string} title - Dialog title
 * @param {string} message - Dialog message
 * @returns {boolean} True if OK clicked
 */
function confirmAction(title, message) {
  const response = FormApp.getUi().prompt(
    title,
    message,
    FormApp.getUi().ButtonSet.OK_CANCEL
  );
  return response.getSelectedButton() === FormApp.getUi().Button.OK;
}
