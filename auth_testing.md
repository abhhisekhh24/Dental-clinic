# Auth Testing — Janata Dental

## Verify admin seeded in MongoDB
```
mongosh
use test_database
db.users.find({role: "admin"}).pretty()
```
Expected: one user with email `admin@janatadental.com` and a bcrypt hash starting with `$2b$`.

## API smoke tests (use REACT_APP_BACKEND_URL)

Login:
```
curl -c cookies.txt -X POST $BACKEND/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@janatadental.com","password":"admin123"}'
```

Me:
```
curl -b cookies.txt $BACKEND/api/auth/me
```

Public appointment create:
```
curl -X POST $BACKEND/api/appointments \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","phone":"9876543210","service":"General Check-up","preferred_date":"2026-03-01","preferred_time":"10:00 AM"}'
```

Admin list:
```
curl -b cookies.txt $BACKEND/api/admin/appointments
```
