from selenium.webdriver.common.by import By
from .base_page import BasePage

class DashboardPage(BasePage):
    TITLE_INPUT = (By.XPATH, "//input[@placeholder='Título']")
    DESC_INPUT = (By.XPATH, "//textarea[@placeholder='Descripción']")
    PRIORITY_SELECT = (By.TAG_NAME, "select")
    CREATE_BTN = (By.XPATH, "//button[contains(text(), 'Crear Ticket')]")
    TABLE = (By.TAG_NAME, "table")

    def create_ticket(self, title, desc, priority="ALTA"):
        self.type_text(*self.TITLE_INPUT, title)
        self.type_text(*self.DESC_INPUT, desc)

        # Seleccionar prioridad (simplificado)
        select = self.find_element(*self.PRIORITY_SELECT)
        select.click()
        select.send_keys(priority)

        self.click(*self.CREATE_BTN)

    def is_ticket_in_table(self, title):
        table_text = self.find_element(*self.TABLE).text
        return title in table_text
