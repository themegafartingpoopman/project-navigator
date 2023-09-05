# 🗺️ Project Navigator

**A comprehensive system for planning, visualizing, and managing AI agent interactions, user data structures, and configuration workflows.**

Project Navigator serves as a central hub for orchestrating complex workflows involving sophisticated AI agents. It provides tools for defining semantic schemas, managing user-specific data, visualizing agent history and metrics, and configuring complex infrastructure processes, enabling users to manage and fine-tune autonomous systems within a unified interface.

## ✨ Features

*   **AI Agent Orchestration:** Develop and manage interactions between various AI agents through dedicated action flows (e.g., Instagram selection, contact flow handling, Gemini integration).
*   **Data Modeling & Schemas:** Define sophisticated database schemas (user schemas, semantic schemes) to structure AI history, configurations, and collected user data.
*   **Visualization Dashboard:** Real-time planning and visualization modules (charts, radar grids) to display agent status, usage details, and interaction paths.
*   **Configuration Workflows:** Manage complex configuration states and user preferences through dynamic workflows.
*   **Agent Memory Management:** Integrated system for managing and persisting AI agent memories and steps.
*   **Infrastructure as Code:** Utilization of Terraform for defining and managing the underlying infrastructure.
*   **Robust Testing:** Extensive testing framework included to ensure the reliability of agent actions, data integrity, and system logic.

## ⚙️ Setup

### Prerequisites

To set up and run Project Navigator, you will need:

*   Node.js and npm
*   Terraform installed
*   A working database (e.g., PostgreSQL)

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/themegafartingpoopman/project-navigator.git
    cd project-navigator
    ```

2.  **Set up Dependencies:**
    Install project dependencies for the backend, core logic, and frontend modules.
    ```bash
    npm install
    ```

3.  **Configure Environment (Infrastructure):**
    Navigate to the infrastructure directory and configure Terraform.
    ```bash
    cd terraform
    # Initialize local setup
    terraform init
    # Apply configuration (only executes state management commands)
    terraform apply
    ```

4.  **Run Development:**
    The application involves both UI components and core logic; ensure local environment variables (in `.env` file, typically required by backend handlers) are configured before running the application servers:
    ```bash
    # Placeholder for running respective entry points, specific commands may depend on configuration setup.
    npm run dev
    ```

## 📦 Architecture Overview

The system is built upon a modular architecture, handling distinct concerns related to agent intelligence, data persistency, and user interface:

*   **Core Management (`src/core/`):** Contains the crucial logic for state management, project analysis, and agent memory handling.
*   **API & Actions (`src/api/`):** Exposed endpoints for controlling AI agents, handling external service interactions (like Gemini or contact flows), and workspace actions.
*   **Data Layer (`src/db/`):** Dedicated modules for defining and managing database schemas, including user data and semantic schemes.
*   **User Interface (`src/ui/`):** Modular components for displaying complex data structures, configuration forms, and navigational layouts.
*   **Infrastructure (`terraform/`):** Defines the required cloud and infrastructure setup using Infrastructure as Code.

## 🤝 Contributing

Contributions are welcome. Please review the `CONTRIBUTING.md` file for detailed guidelines on how to participate in the development of Project Navigator.