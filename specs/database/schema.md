# Database Schema
- Table: tasks
  - id: Integer (Primary Key)
  - user_id: String (Indexed)
  - title: String
  - completed: Boolean (Default: False)