import time
import pytest
from pages.login_page import LoginPage
from pages.dashboard_page import DashboardPage
from pages.ticket_page import TicketPage

# NOTA: Asegúrate de tener estos usuarios creados en tu base de datos PostgreSQL
REQUESTER_EMAIL = "req@test.com"
REQUESTER_PASS = "123456"
AGENT_EMAIL = "agent@test.com"
AGENT_PASS = "123456"

def test_01_login_fallido(driver):
    """Escenario 1: Login fallido"""
    login_page = LoginPage(driver)
    login_page.login("correo_falso@test.com", "wrongpass")

    time.sleep(1)
    assert "Credenciales incorrectas" in login_page.get_error_message()

def test_02_login_y_crear_ticket(driver):
    """Escenario 2 y 3: Login Exitoso y Creación de Ticket"""
    login_page = LoginPage(driver)
    login_page.login(REQUESTER_EMAIL, REQUESTER_PASS)

    time.sleep(2) # Esperar redirección
    assert "/dashboard" in driver.current_url

    dashboard = DashboardPage(driver)
    dashboard.create_ticket("Ticket Automatizado", "Prueba con Selenium", "ALTA")

    time.sleep(2)
    assert dashboard.is_ticket_in_table("Ticket Automatizado") == True

def test_03_flujo_agente(driver):
    """Escenario 4 y 5: Agente se asigna ticket, cambia estado y comenta"""
    login_page = LoginPage(driver)
    login_page.login(AGENT_EMAIL, AGENT_PASS)
    time.sleep(2)

    # El agente entra al ticket (asumiendo que hay uno en la tabla)
    # Simulamos clic en el primer ticket de la tabla
    driver.find_element("xpath", "//table/tbody/tr[1]/td[2]/a").click()
    time.sleep(2)

    ticket_page = TicketPage(driver)
    # Asignarse
    ticket_page.assign_ticket()
    time.sleep(1)
    # Cambiar estado
    ticket_page.change_status()
    time.sleep(1)
    # Comentar
    ticket_page.add_comment("Comentario de prueba automatizado")
    time.sleep(1)

    assert "Comentario de prueba automatizado" in ticket_page.get_last_comment()
