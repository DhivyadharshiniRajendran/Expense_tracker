from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env",
        env_ignore_empty=True,
        extra="ignore"
    )
    database_url: str = "sqlite:///./expense_tracker.db"
    secret_key: str = "default-secret-key-abc123xyz"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 1440

settings = Settings()