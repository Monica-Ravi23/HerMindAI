"""Password hashing with bcrypt (direct bcrypt to avoid passlib/bcrypt 5.x incompatibility)."""
import bcrypt

# bcrypt has a 72-byte limit; use first 72 bytes of UTF-8 to avoid ValueError
MAX_BCRYPT_BYTES = 72


def hash_password(password: str) -> str:
    raw = password.encode("utf-8")[:MAX_BCRYPT_BYTES]
    return bcrypt.hashpw(raw, bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    raw = plain.encode("utf-8")[:MAX_BCRYPT_BYTES]
    return bcrypt.checkpw(raw, hashed.encode("utf-8"))
