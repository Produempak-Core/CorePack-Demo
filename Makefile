.PHONY: install generate dev build preview lint typecheck test a11y ci

install:
	npm install

generate:
	npm run generate

dev:
	npm run dev

build:
	npm run build

preview:
	npm run preview

lint:
	npm run lint

typecheck:
	npm run typecheck

test:
	npm run test

a11y:
	npm run test:a11y

ci:
	npm run ci
