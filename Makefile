.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1665 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1665 demo
grafico:
	./bin/ara1665 grafico assets/grafico.svg
serve:
	./bin/ara1665 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1665 grafico assets/.grafico-check.svg
	diff assets/grafico.svg assets/.grafico-check.svg
	rm -f assets/.grafico-check.svg
	./bin/ara1665 demo > /dev/null
	./bin/ara1665 analyze exemplo/input.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__ assets/.grafico-check.svg
