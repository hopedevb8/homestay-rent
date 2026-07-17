"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QuoteRequestsController = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const current_user_decorator_1 = require("../common/decorators/current-user.decorator");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const create_quote_request_dto_1 = require("./dto/create-quote-request.dto");
const quote_requests_service_1 = require("./quote-requests.service");
const update_quote_request_status_dto_1 = require("./dto/update-quote-request-status.dto");
let QuoteRequestsController = class QuoteRequestsController {
    constructor(quoteRequestsService) {
        this.quoteRequestsService = quoteRequestsService;
    }
    createQuoteRequest(dto, currentUser) {
        return this.quoteRequestsService.createQuoteRequest(dto, currentUser);
    }
    listManagedQuoteRequests() {
        return this.quoteRequestsService.listManagedQuoteRequests();
    }
    updateQuoteRequestStatus(id, dto) {
        return this.quoteRequestsService.updateQuoteRequestStatus(id, dto);
    }
};
exports.QuoteRequestsController = QuoteRequestsController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_quote_request_dto_1.CreateQuoteRequestDto, Object]),
    __metadata("design:returntype", void 0)
], QuoteRequestsController.prototype, "createQuoteRequest", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.UserRole.HOST, client_1.UserRole.ADMIN),
    (0, common_1.Get)("manage/all"),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], QuoteRequestsController.prototype, "listManagedQuoteRequests", null);
__decorate([
    (0, roles_decorator_1.Roles)(client_1.UserRole.HOST, client_1.UserRole.ADMIN),
    (0, common_1.Patch)("manage/:id"),
    __param(0, (0, common_1.Param)("id")),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_quote_request_status_dto_1.UpdateQuoteRequestStatusDto]),
    __metadata("design:returntype", void 0)
], QuoteRequestsController.prototype, "updateQuoteRequestStatus", null);
exports.QuoteRequestsController = QuoteRequestsController = __decorate([
    (0, common_1.Controller)("quote-requests"),
    __metadata("design:paramtypes", [quote_requests_service_1.QuoteRequestsService])
], QuoteRequestsController);
