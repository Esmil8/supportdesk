from selenium.webdriver.common.by import By
from .base_page import BasePage

class LoginPage(BasePage):
    # Selectores basados en tu React
    EMAIL_INPUT = (By.XPATH, "//input[@type='email']")
    PASSWORD_INPUT = (By.XPATH, "//input[@type='password']")
    LOGIN_BTN = (By.XPATH, "//button[contains(text(), 'Iniciar Sesión')]")
    ERROR_MSG = (By.TAG_NAME, "p")

    def login(self, email, password):
        self.type_text(*self.EMAIL_INPUT, email)
        self.type_text(*self.PASSWORD_INPUT, password)
        self.click(*self.LOGIN_BTN)

    def get_error_message(self):
        return self.find_element(*self.ERROR_MSG).text
