CREATE DATABASE events_practice;

CREATE ROLE event_manager 
PASSWORD 'l23';

ALTER DATABASE events_practice OWNER TO event_manager;

GRANT CREATE ON DATABASE events_practice TO event_manager;

ALTER USER event_manager CREATEDB;
ALTER USER event_manager NOCREATEDB;

ALTER ROLE event_manager WITH LOGIN;