from selenium.webdriver.common.by import By
from .base_page import BasePage

class TicketPage(BasePage):
    ASSIGN_BTN = (By.XPATH, "//button[contains(text(), 'Asignarme este Ticket')]")
    STATUS_BTN = (By.XPATH, "//button[contains(text(), 'Pasar a En Progreso')]")
    COMMENT_INPUT = (By.XPATH, "//input[@placeholder='Escribe un comentario...']")
    SEND_COMMENT_BTN = (By.XPATH, "//button[contains(text(), 'Enviar')]")
    COMMENTS_DIV = (By.XPATH, "//div[contains(@style, 'background: #f4f4f9')]")

    def assign_ticket(self):
        self.click(*self.ASSIGN_BTN)

    def change_status(self):
        self.click(*self.STATUS_BTN)

    def add_comment(self, text):
        self.type_text(*self.COMMENT_INPUT, text)
        self.click(*self.SEND_COMMENT_BTN)

    def get_last_comment(self):
        comments = self.driver.find_elements(*self.COMMENTS_DIV)
        return comments[-1].text
