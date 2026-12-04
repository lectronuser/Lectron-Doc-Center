# Entry point only: every target delegates to a script in tools/scripts/.
# Logic lives in the scripts so CI can run exactly the same commands.
SCRIPTS := tools/scripts

.DEFAULT_GOAL := help
.PHONY: help bootstrap hooks serve serve-lan build check clean distclean

help: ## Show available targets
	@grep -E '^[a-z-]+:.*## ' $(MAKEFILE_LIST) | awk -F ':.*## ' '{printf "  %-10s %s\n", $$1, $$2}'

bootstrap: ## Create .venv and install pinned dependencies
	@$(SCRIPTS)/bootstrap.sh

hooks: ## Enable the git hooks in tools/hooks/ (once per clone)
	@$(SCRIPTS)/install-hooks.sh

serve: ## Start the live-reload server on http://localhost:8000
	@$(SCRIPTS)/serve.sh

serve-lan: ## Same as serve, reachable from other computers on the network
	@$(SCRIPTS)/serve.sh --lan

build: ## Build the site into site/ (fails on broken links)
	@$(SCRIPTS)/build.sh

check: ## Run all linters and file checks (same as CI)
	@$(SCRIPTS)/check.sh

clean: ## Remove build output
	@$(SCRIPTS)/clean.sh

distclean: ## Remove build output and .venv
	@$(SCRIPTS)/clean.sh --all
