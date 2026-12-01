# Entry point only: every target delegates to a script in tools/scripts/.
# Logic lives in the scripts so CI can run exactly the same commands.
SCRIPTS := tools/scripts

.DEFAULT_GOAL := help
.PHONY: help bootstrap serve build clean distclean

help: ## Show available targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  %-10s %s\n", $$1, $$2}'

bootstrap: ## Create .venv and install pinned dependencies
	@$(SCRIPTS)/bootstrap.sh

serve: ## Start the live-reload server on http://127.0.0.1:8000
	@$(SCRIPTS)/serve.sh

build: ## Build the site into site/ (fails on any warning)
	@$(SCRIPTS)/build.sh

clean: ## Remove build output
	@$(SCRIPTS)/clean.sh

distclean: ## Remove build output and .venv
	@$(SCRIPTS)/clean.sh --all
