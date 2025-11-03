from selenium import webdriver
from selenium.webdriver.common.by import By
import time


driver = webdriver.Chrome()
driver.get("file:///C:/Users/prasa/OneDrive/Desktop/Software%20Testing/index.html")  


test_cases = {
    
    "All Valid": ("JohnDoe", "john@spit.ac.in", 30, "Valid username.", "Valid email.", "Valid age."),
    
    "Invalid Username": ("Jo", "john@spit.ac.in", 30, "Invalid username.", "Valid email.", "Valid age."),
   
    "Invalid Email": ("JohnDoe", "john@gmail.com", 30, "Valid username.", "Invalid email.", "Valid age."),
    
    "Invalid Age Low": ("JohnDoe", "john@spit.ac.in", 10, "Valid username.", "Valid email.", "Invalid age."),
    "Invalid Age High": ("JohnDoe", "john@spit.ac.in", 70, "Valid username.", "Valid email.", "Invalid age."),
    
}

for desc, (username_val, email_val, age_val, exp_user, exp_email, exp_age) in test_cases.items():
    username_input = driver.find_element(By.ID, "username")
    email_input = driver.find_element(By.ID, "email")
    age_input = driver.find_element(By.ID, "age")
    submit_button = driver.find_element(By.TAG_NAME, "button")

    username_input.clear()
    username_input.send_keys(username_val)

    email_input.clear()
    email_input.send_keys(email_val)

    age_input.clear()
    age_input.send_keys(str(age_val))

    submit_button.click()
    time.sleep(0.5)

    actual_user = driver.find_element(By.ID, "usernameResult").text
    actual_email = driver.find_element(By.ID, "emailResult").text
    actual_age = driver.find_element(By.ID, "ageResult").text

    print(f"{desc} -> Username: {actual_user}, Email: {actual_email}, Age: {actual_age}")
    assert actual_user == exp_user, f"User check failed for {desc}"
    assert actual_email == exp_email, f"Email check failed for {desc}"
    assert actual_age == exp_age, f"Age check failed for {desc}"

driver.quit()
