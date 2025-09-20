env:
	cp .env.example .env

up:
	docker compose up -d

down:
	docker compose down

logs:
	docker compose logs -f

restart:
	@make down
	@make up

ps:
	docker compose ps

clean:
	docker compose down -v
