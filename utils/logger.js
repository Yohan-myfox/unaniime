/**
 * Logger - Logs structurés pour le debugging
 */
export class Logger {
  static info(message, data = {}) {
    console.log(`✅ [INFO] ${message}`, data);
  }

  static success(message, data = {}) {
    console.log(`✅ [SUCCESS] ${message}`, data);
  }

  static warn(message, data = {}) {
    console.warn(`⚠️ [WARN] ${message}`, data);
  }

  static error(message, data = {}) {
    console.error(`❌ [ERROR] ${message}`, data);
  }

  static section(title) {
    console.log(`\n${'='.repeat(60)}\n📌 ${title}\n${'='.repeat(60)}`);
  }

  static step(stepNumber, description) {
    console.log(`\n  ${stepNumber}️⃣ ${description}`);
  }
}
