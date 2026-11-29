
from getpass import getpass
from app import app, db, User
from werkzeug.security import generate_password_hash

with app.app_context():

    print("\n=== CREATE KITCHEN STAFF ACCOUNT ===")

    name = input("Enter staff name: ").strip()
    email = input("Enter staff email: ").strip().lower()
    password = getpass("Enter staff password: ")
    confirm_password = getpass("Confirm password: ")

    if not name or not email:
        print("Name and email are required.")

    elif len(password) < 8:
        print("Password must contain at least 8 characters.")

    elif password != confirm_password:
        print("Passwords do not match.")

    elif User.query.filter_by(email=email).first():
        print("An account with this email already exists.")

    else:
        try:
            staff = User(
                name=name,
                email=email,
                password=generate_password_hash(password),
                role="kitchen_staff"
            )

            db.session.add(staff)
            db.session.commit()

            print("\nKitchen Staff account created successfully!")
            print("Name:", staff.name)
            print("Email:", staff.email)
            print("Role:", staff.role)

        except Exception as error:
            db.session.rollback()
            print("Could not create account:", error)
